import type { MarkdownExtensionManifest } from '../../../MarkdownEngine.js';

export const mermaidManifest = {
  name: 'mermaid',
  description: 'Mermaid diagrams rendered as SVG.',
  dependencies: ['@mermaid-js/mermaid-max', '@mermaid-js/plugin-html-labels'],
  fences: [{ language: 'mermaid', className: 'mermaid', sizing: 'intrinsic' }],
  interactive: true,
  capabilities: ['interactive', 'network', 'wasm'],
  styles: `
.mermaid { box-sizing: border-box; max-width: 100%; overflow-x: auto; }
.mermaid > svg { display: block; height: auto; max-width: 100%; }
.mermaid-error { color: var(--calc-error, var(--red-text, #b42318)); white-space: pre-wrap; }
`,
} as const satisfies MarkdownExtensionManifest;
