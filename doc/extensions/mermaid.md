# Mermaid in Markdown

The extension uses the official `@mermaid-js/mermaid-max@^13.0.0` renderer
together with `mermaid@^13.0.0` and `@mermaid-js/plugin-html-labels@^13.0.0`.
These optional dependencies retain the existing diagram/layout coverage and
HTML-label behavior after Mermaid's package modularization. Hosts installing
with `--omit=optional` must install these packages to enable the extension.
`mermaidExtension()` and Markdown fences keep their public interfaces.

Each extension uses a private Mermaid instance. HTML labels remain enabled by
default, and frontmatter `config.htmlLabels: false` selects SVG labels without
changing the extension's strict security configuration.

Mermaid diagrams render with the extension's strict security configuration. For
[standalone SVG export](../visual-export.md), author diagrams with SVG labels:

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
  accTitle: Signal path
  A[Input] --> B[Output]
```

The export captures SVG presentation attributes from the mounted diagram. It
preserves the viewBox, accessible title and local marker references. External
resources, active content and stylesheet rules are removed by the shared
exporter. Fonts are named in the SVG and depend on the viewing environment.
HTML labels and SVG image elements are unsupported for export. In those cases
serialization rejects and the diagram stays visible.
