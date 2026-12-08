// Shiki in the browser, with the same themes as the build, for code that only exists
// once someone fills in a form. Loaded on demand; only the three grammars we need.
import { createHighlighterCore, type HighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

export type Lang = 'json' | 'shellscript' | 'powershell';

// Highlighting a huge response would freeze the page; past this it is shown as plain text.
const MAX_LENGTH = 200_000;
let highlighter: Promise<HighlighterCore> | null = null;

function load() {
  highlighter ??= createHighlighterCore({
    themes: [import('shiki/themes/light-plus.mjs'), import('shiki/themes/github-dark.mjs')],
    langs: [import('shiki/langs/json.mjs'), import('shiki/langs/shellscript.mjs'), import('shiki/langs/powershell.mjs')],
    engine: createJavaScriptRegexEngine(),
  });
  return highlighter;
}

const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

// Fills an existing <pre><code> in place, so copy buttons bound to the <pre> keep working.
export async function highlightInto(pre: HTMLElement, code: string, lang: Lang | null) {
  const plain = () => {
    pre.querySelector('code')!.innerHTML = escapeHtml(code);
  };
  if (!lang || code.length > MAX_LENGTH) return plain();
  try {
    const html = (await load()).codeToHtml(code, { lang, themes: { light: 'light-plus', dark: 'github-dark' }, defaultColor: false });
    const template = document.createElement('template');
    template.innerHTML = html;
    const out = template.content.querySelector('pre')!;
    pre.className = out.className;
    pre.setAttribute('style', out.getAttribute('style') ?? '');
    pre.innerHTML = out.innerHTML;
  } catch {
    plain();
  }
}
