import type { MarkdownDocumentContext, MarkdownExtension } from '../../../MarkdownEngine.js';
import { mermaidManifest } from './manifest.js';
import { renderExtensionError } from '../../extensionUtils.js';

type MermaidApi = ReturnType<typeof import('@mermaid-js/mermaid-max').createMermaid>;
let sequence = 0;

export const mermaidExtension = (): MarkdownExtension => {
  let loading: Promise<MermaidApi> | undefined;
  const rendered = new Set<Element>();

  const load = (): Promise<MermaidApi> => {
    loading ??= Promise.all([
      import(/* webpackChunkName: "markdown-mermaid" */ '@mermaid-js/mermaid-max'),
      import(/* webpackChunkName: "markdown-mermaid" */ '@mermaid-js/plugin-html-labels/loader'),
    ]).then(async ([{ createMermaid }, { createHtmlLabelsLoader }]) => {
      const mermaid = createMermaid();
      // Mermaid Max keeps the v12 plugins and layouts. Its default HTML loader
      // locks labels to the host; retain this extension's existing per-diagram
      // htmlLabels setting, including false for standalone SVG export.
      await mermaid.registerPlugins([createHtmlLabelsLoader({ defaultEnabled: true, secure: false })]);
      mermaid.initialize({
        theme: 'neutral',
        securityLevel: 'strict',
      });
      return mermaid;
    });
    return loading;
  };

  const render = async (container: Element, source: string, context: MarkdownDocumentContext): Promise<void> => {
    try {
      const mermaid = await load();
      if (context.signal?.aborted) return;
      const { svg, bindFunctions } = await mermaid.render(`mathjslab-mermaid-${++sequence}`, source);
      if (context.signal?.aborted) return;
      container.innerHTML = svg;
      bindFunctions?.(container);
      rendered.add(container);
    } catch (error) {
      if (context.signal?.aborted) return;
      renderExtensionError(container, 'Mermaid', 'mermaid', source, error, context);
    }
  };

  const disposeContainer = (container: Element): void => {
    rendered.delete(container);
    container.replaceChildren();
  };

  return {
    name: mermaidManifest.name,
    manifest: mermaidManifest,
    fences: [
      {
        ...mermaidManifest.fences[0],
        render,
        dispose: disposeContainer,
        exportSVG(container) {
          const svg = rendered.has(container) ? container.querySelector('svg') : null;
          return svg ? import('./exportSVG.js').then(({ exportMermaidSVG }) => exportMermaidSVG(svg)) : undefined;
        },
      },
    ],
    dispose() {
      for (const container of rendered) container.replaceChildren();
      rendered.clear();
      loading = undefined;
    },
  };
};
