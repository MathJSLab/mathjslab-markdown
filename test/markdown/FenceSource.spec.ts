import { MarkdownEngine } from '../../src/MarkdownEngine.js';

describe('extension fence sources', () => {
  test.each(['trusted', 'sanitized', 'strict'] as const)('preserves payload whitespace and delimiter handling in %s mode', async (securityMode) => {
    const sources: string[] = [];
    const engine = new MarkdownEngine({
      securityMode,
      extensions: [
        {
          name: 'capture',
          fences: [
            {
              language: 'capture',
              className: 'capture',
              async render(_container, source) {
                sources.push(source);
              },
            },
          ],
        },
      ],
    });
    const container = document.createElement('div');
    const cases = [
      ['```capture\nfirst  \n  second\t\n```', 'first  \n  second\t'],
      ['```capture\nfirst\n\n```', 'first\n'],
      ['```capture\nfirst\n\n\n```', 'first\n\n'],
      ['~~~capture\nfirst\n\n~~~~~  \n', 'first\n'],
      ['````capture\nfirst\n```\n\n````', 'first\n```\n'],
      ['  ```capture\n  first  \n    second\t\n  \n  ```', 'first  \n  second\t\n'],
      ['> ```capture\n> first\n> \n> ```', 'first\n'],
      ['- ```capture\n  first\n  \n  ```', 'first\n'],
      ['```capture\nfirst', 'first'],
      ['```capture\nfirst\n', 'first'],
      ['```capture\nfirst\n\n', 'first\n'],
      ['~~~capture\nfirst\n\n\n', 'first\n\n'],
      ['```capture\r\nfirst\r\n\r\n```', 'first\n'],
      ['```capture\n```', ''],
    ] as const;
    try {
      const session = await engine.renderDocument(cases[0][0], container);
      expect(sources.at(-1)).toBe(cases[0][1]);
      for (const [markdown, expected] of cases.slice(1)) {
        await session.update(markdown);
        expect(sources.at(-1)).toBe(expected);
      }
      expect(sources).toHaveLength(cases.length);
      await session.update('    first  \n\n    second\t\n');
      expect(sources).toHaveLength(cases.length);
      expect(container.querySelector('pre code')?.textContent).toBe('first  \n\nsecond\t\n');
      await session.dispose();
    } finally {
      await engine.dispose();
    }
  });
});
