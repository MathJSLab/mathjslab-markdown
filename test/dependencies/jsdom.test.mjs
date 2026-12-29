import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

// Follow Jest's actual dependency chain, including any nested installations.
const require = createRequire(import.meta.url);
const requireFromEnvironment = createRequire(require.resolve('jest-environment-jsdom'));
const requireFromJSDOM = createRequire(requireFromEnvironment.resolve('jsdom'));
const { JSDOM } = requireFromEnvironment('jsdom');
const parse5 = requireFromJSDOM('parse5');

test('the Jest jsdom consumer loads its parser synchronously and preserves parser entry points', () => {
  const source = '<!doctype html><main><p title="lesson">A &amp; B</p></main>';
  const document = parse5.parse(source);
  assert.equal(parse5.serialize(document), '<!DOCTYPE html><html><head></head><body><main><p title="lesson">A &amp; B</p></main></body></html>');

  const fragment = parse5.parseFragment('<table></table>');
  const table = fragment.childNodes[0];
  assert.equal(parse5.serializeOuter(table), '<table></table>');
  const rows = parse5.parseFragment(table, '<tr><td>42</td></tr>', {});
  assert.equal(parse5.serialize(rows), '<tbody><tr><td>42</td></tr></tbody>');
});

test('jsdom parsing and serialization retain source locations', () => {
  const source = '<!doctype html><main><p data-label="lesson">A &amp; B</p></main>';
  const dom = new JSDOM(source, { includeNodeLocations: true, url: 'https://examples.test/' });
  try {
    const paragraph = dom.window.document.querySelector('p');
    assert.equal(paragraph.textContent, 'A & B');
    assert.equal(paragraph.getAttribute('data-label'), 'lesson');
    const location = dom.nodeLocation(paragraph);
    assert.equal(location.startLine, 1);
    assert.equal(location.startCol, source.indexOf('<p ') + 1);
    assert.equal(location.startOffset, source.indexOf('<p '));
    assert.equal(location.endLine, 1);
    assert.equal(location.endCol, source.indexOf('</p>') + '</p>'.length + 1);
    assert.equal(location.endOffset, source.indexOf('</p>') + '</p>'.length);
    assert.equal(location.startTag.startOffset, location.startOffset);
    assert.equal(location.endTag.endOffset, location.endOffset);
    assert.equal(dom.serialize(), '<!DOCTYPE html><html><head></head><body><main><p data-label="lesson">A &amp; B</p></main></body></html>');
  } finally {
    dom.window.close();
  }
});

test('jsdom templates and contextual fragments preserve their contents', () => {
  const dom = new JSDOM('<!doctype html><body></body>');
  try {
    const { document } = dom.window;
    const template = document.createElement('template');
    template.innerHTML = '<section><strong>Lesson</strong><template><p>Nested</p></template></section>';
    assert.equal(template.childNodes.length, 0);
    assert.equal(template.content.querySelector('strong').textContent, 'Lesson');
    assert.equal(template.content.querySelector('template').content.querySelector('p').textContent, 'Nested');
    document.body.append(template.content.cloneNode(true));
    assert.equal(document.body.querySelector('strong').textContent, 'Lesson');
    assert.equal(template.content.childNodes.length, 1);

    const table = document.createElement('table');
    document.body.append(table);
    const range = document.createRange();
    range.selectNodeContents(table);
    table.append(range.createContextualFragment('<tr><td>Value</td></tr>'));
    assert.equal(table.innerHTML, '<tbody><tr><td>Value</td></tr></tbody>');
    assert.equal(table.querySelector('td').textContent, 'Value');
  } finally {
    dom.window.close();
  }
});

test('jsdom preserves SVG and MathML namespaces through HTML fragments', () => {
  const dom = new JSDOM('<!doctype html><body></body>');
  try {
    const { document } = dom.window;
    const template = document.createElement('template');
    template.innerHTML =
      '<svg viewBox="0 0 10 10"><g><path d="M0 0 L10 10"></path></g><foreignObject><p>Diagram</p></foreignObject></svg><math><mrow><mi>x</mi><mo>+</mo><mn>1</mn></mrow></math>';
    document.body.append(template.content.cloneNode(true));
    const svg = document.querySelector('svg');
    assert.equal(svg.namespaceURI, 'http://www.w3.org/2000/svg');
    assert.equal(svg.getAttribute('viewBox'), '0 0 10 10');
    assert.equal(svg.querySelector('path').namespaceURI, svg.namespaceURI);
    assert.equal(svg.querySelector('foreignObject p').namespaceURI, 'http://www.w3.org/1999/xhtml');
    const math = document.querySelector('math');
    assert.equal(math.namespaceURI, 'http://www.w3.org/1998/Math/MathML');
    assert.equal(math.querySelector('mi').namespaceURI, math.namespaceURI);
    assert.equal(math.textContent, 'x+1');

    const style = document.createElementNS(svg.namespaceURI, 'style');
    style.textContent = 'path { stroke: black; }';
    svg.append(style);
    const roundTrip = document.createElement('template');
    roundTrip.innerHTML = document.body.innerHTML;
    assert.equal(roundTrip.content.querySelector('svg style').namespaceURI, svg.namespaceURI);
    assert.equal(roundTrip.content.querySelector('math mi').textContent, 'x');
  } finally {
    dom.window.close();
  }
});

test('jsdom custom elements connect parsed content and clone shadow templates', () => {
  const dom = new JSDOM('<!doctype html><body></body>');
  try {
    const { document, customElements, HTMLElement } = dom.window;
    const template = document.createElement('template');
    template.innerHTML = '<style>:host { display: block; }</style><slot></slot>';
    let connections = 0;
    let disconnections = 0;
    class MarkdownProbe extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({ mode: 'open' }).append(template.content.cloneNode(true));
      }

      connectedCallback() {
        connections++;
      }

      disconnectedCallback() {
        disconnections++;
      }
    }
    customElements.define('dependency-markdown', MarkdownProbe);
    document.body.innerHTML = '<dependency-markdown data-title="Lesson"><p>Content</p></dependency-markdown>';
    const element = document.querySelector('dependency-markdown');
    assert.ok(element instanceof MarkdownProbe);
    assert.equal(element.getAttribute('data-title'), 'Lesson');
    assert.equal(element.querySelector('p').textContent, 'Content');
    assert.ok(element.shadowRoot.querySelector('slot'));
    assert.equal(element.shadowRoot.querySelector('style').textContent, ':host { display: block; }');
    assert.equal(connections, 1);
    element.remove();
    assert.equal(disconnections, 1);
  } finally {
    dom.window.close();
  }
});
