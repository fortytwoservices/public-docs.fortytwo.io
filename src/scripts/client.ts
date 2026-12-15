const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

const COPY = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';
const CHECK = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

// ---------- Theme ----------
$('#theme-toggle')?.addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {}
  renderMermaid(true);
});

// ---------- Mobile nav ----------
const menu = $('#menu-button');
const header = $('.site-header');

function setNav(open: boolean) {
  document.body.classList.toggle('nav-open', open);
  menu?.setAttribute('aria-expanded', String(open));
  menu?.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

// The drawer opens below the header, whose height depends on the viewport.
const syncHeaderHeight = () => document.documentElement.style.setProperty('--header-height', `${header?.offsetHeight ?? 113}px`);
syncHeaderHeight();
addEventListener('resize', syncHeaderHeight);

menu?.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
$('#sidebar')?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) setNav(false);
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setNav(false);
});

// Keep the current product's tab in view on narrow screens.
$('.product-tab[aria-current="true"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });

// ---------- Page menu ----------
const pageCopy = $<HTMLButtonElement>('.page-menu-copy');
pageCopy?.addEventListener('click', async () => {
  const text = fetch(pageCopy.dataset.markdown!).then((r) => r.text());
  const label = $('span', pageCopy)!;
  try {
    // Safari only allows a clipboard write started inside the click, so hand it the pending text.
    if ('ClipboardItem' in window) {
      await navigator.clipboard.write([new ClipboardItem({ 'text/plain': text.then((t) => new Blob([t], { type: 'text/plain' })) })]);
    } else {
      await navigator.clipboard.writeText(await text);
    }
    label.textContent = 'Copied';
  } catch {
    label.textContent = 'Copy not allowed';
  }
  setTimeout(() => (label.textContent = 'Copy page'), 1600);
});

const pageMore = $<HTMLDetailsElement>('.page-menu-more');
document.addEventListener('click', (e) => {
  if (pageMore?.open && !pageMore.contains(e.target as Node)) pageMore.open = false;
});
$('.toc-mobile')?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) ($('.toc-mobile') as HTMLDetailsElement).open = false;
});

// ---------- Code copy ----------
function addCopyButton(block: HTMLElement) {
  const pre = $('pre', block)!;
  const button = document.createElement('button');
  // Not a submit button: code blocks and tabs also sit inside forms, such as Try it on the API reference.
  button.type = 'button';
  button.className = 'copy-button';
  button.setAttribute('aria-label', 'Copy code');
  button.innerHTML = COPY;
  button.addEventListener('click', async () => {
    await navigator.clipboard.writeText(pre.querySelector('code')?.innerText ?? pre.innerText);
    button.innerHTML = CHECK;
    button.classList.add('copied');
    setTimeout(() => {
      button.innerHTML = COPY;
      button.classList.remove('copied');
    }, 1600);
  });
  $('.code-header', block)!.append(button);
}
$$('.code-block').forEach(addCopyButton);

// ---------- PGP encryption form (security page) ----------
// OpenPGP.js is bundled rather than loaded from a CDN, and only fetched on the page that uses it.
const pgpBox = $('.pgp-encrypt');
if (pgpBox) {
  import('./pgp-encrypt').then(async ({ mountPgpEncrypt }) => {
    await mountPgpEncrypt(pgpBox);
    const output = $('.pgp-output', pgpBox);
    if (output) addCopyButton(output);
  });
}

// ---------- Tabs ----------
for (const tabs of $$('.tabs')) {
  const panes = $$(':scope > .tab', tabs);
  const list = document.createElement('div');
  list.className = 'tab-list';
  list.setAttribute('role', 'tablist');
  panes.forEach((pane, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('role', 'tab');
    button.textContent = pane.dataset.label ?? `Tab ${i + 1}`;
    button.addEventListener('click', () => {
      panes.forEach((p, j) => p.classList.toggle('active', j === i));
      $$('button', list).forEach((b, j) => b.setAttribute('aria-selected', String(j === i)));
    });
    list.append(button);
  });
  tabs.prepend(list);
  tabs.classList.add('ready');
  (list.firstElementChild as HTMLButtonElement | null)?.click();
}

// ---------- Image lightbox ----------
// Every image in a page opens bigger, except one that links to another page.
const lightbox = $<HTMLDialogElement>('#lightbox');
const IMAGE_FILE = /\.(png|jpe?g|gif|webp|avif|svg)$/i;
for (const img of $$<HTMLImageElement>('.prose img')) {
  const link = img.closest('a');
  if (link && !IMAGE_FILE.test(new URL(link.href).pathname)) continue;
  img.classList.add('zoomable');
  img.addEventListener('click', (e) => {
    if (!lightbox) return;
    e.preventDefault();
    lightbox.replaceChildren(Object.assign(document.createElement('img'), { src: img.currentSrc || img.src, alt: img.alt }));
    lightbox.showModal();
  });
}
lightbox?.addEventListener('click', () => lightbox.close());

// ---------- Mermaid ----------
const diagrams = $$('pre.mermaid');
diagrams.forEach((d) => (d.dataset.source = d.textContent ?? ''));

// Diagrams open bigger too. Mermaid caps the svg at its natural width, so the copy drops that cap.
for (const d of diagrams) {
  d.addEventListener('click', () => {
    const svg = d.querySelector('svg');
    if (!lightbox || !svg) return;
    const copy = svg.cloneNode(true) as SVGElement;
    copy.style.maxWidth = '';
    copy.removeAttribute('width');
    lightbox.replaceChildren(Object.assign(document.createElement('div'), { className: 'lightbox-diagram' }));
    lightbox.firstElementChild!.append(copy);
    lightbox.showModal();
  });
}

async function renderMermaid(rerender = false) {
  if (!diagrams.length) return;
  const url = 'https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs';
  const { default: mermaid } = await import(/* @vite-ignore */ url);
  const css = getComputedStyle(document.documentElement);
  const hsl = (v: string) => `hsl(${css.getPropertyValue(v).trim().split(' ').join(', ')})`;
  mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    fontFamily: 'Plus Jakarta Sans Variable, sans-serif',
    themeVariables: {
      primaryColor: hsl('--muted'),
      primaryBorderColor: hsl('--input-border'),
      primaryTextColor: hsl('--heading'),
      lineColor: hsl('--muted-foreground'),
      secondaryColor: hsl('--card'),
      tertiaryColor: hsl('--background'),
      clusterBkg: hsl('--surface-sunken'),
      clusterBorder: hsl('--border'),
      fontSize: '14px',
    },
  });
  if (rerender) diagrams.forEach((d) => {
    d.removeAttribute('data-processed');
    d.textContent = d.dataset.source ?? '';
  });
  await mermaid.run({ nodes: diagrams });
}
renderMermaid();

// ---------- Table of contents scrollspy ----------
const tocLinks = $$<HTMLAnchorElement>('.toc a');
if (tocLinks.length) {
  const targets = tocLinks.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean) as HTMLElement[];
  const update = () => {
    let current = targets[0];
    for (const t of targets) if (t.getBoundingClientRect().top < 160) current = t;
    tocLinks.forEach((a) => a.classList.toggle('active', decodeURIComponent(a.hash.slice(1)) === current?.id));
  };
  addEventListener('scroll', update, { passive: true });
  update();
}

// ---------- API reference ----------
if ($('.api-try-form')) import('./api-console').then(({ mountApiConsoles }) => mountApiConsoles());

// The sidebar marks the operation in view, like the table of contents does.
const opLinks = $$<HTMLAnchorElement>('.api-op-link[data-op]');
if (opLinks.length) {
  const ops = $$('.api-op');
  const update = () => {
    let current = ops[0];
    for (const op of ops) if (op.getBoundingClientRect().top < 160) current = op;
    opLinks.forEach((a) => a.classList.toggle('active', a.dataset.op === current?.id));
  };
  addEventListener('scroll', update, { passive: true });
  update();
  opLinks.find((a) => a.classList.contains('active'))?.scrollIntoView({ block: 'nearest' });
}

// ---------- Search (Pagefind, built by `npm run build`) ----------
const dialog = $<HTMLDialogElement>('#search-dialog')!;
const input = $<HTMLInputElement>('#search-input')!;
const results = $('#search-results')!;
let product = '';
let includeApi = false;
let selected = 0;
let pagefind: any = null;

async function loadPagefind() {
  if (pagefind !== null) return pagefind;
  try {
    const bundle = '/pagefind/pagefind.js';
    pagefind = await import(/* @vite-ignore */ bundle);
    await pagefind.init();
  } catch {
    pagefind = false;
  }
  return pagefind;
}

function openSearch() {
  dialog.showModal();
  input.select();
  loadPagefind();
}

$('#search-trigger')?.addEventListener('click', openSearch);
addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    dialog.open ? dialog.close() : openSearch();
  } else if (e.key === '/' && !dialog.open && !(e.target instanceof HTMLInputElement)) {
    e.preventDefault();
    openSearch();
  }
});
dialog.addEventListener('click', (e) => e.target === dialog && dialog.close());

const scope = $<HTMLSelectElement>('#search-scope')!;
scope.addEventListener('change', () => {
  const option = scope.selectedOptions[0];
  product = option.value;
  includeApi = option.hasAttribute('data-api');
  search();
  input.focus();
});

function select(i: number) {
  const links = $$<HTMLAnchorElement>('a', results);
  if (!links.length) return;
  selected = (i + links.length) % links.length;
  links.forEach((a, j) => a.setAttribute('aria-selected', String(j === selected)));
  links[selected].scrollIntoView({ block: 'nearest' });
}

input.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    select(selected + (e.key === 'ArrowDown' ? 1 : -1));
  } else if (e.key === 'Enter') {
    $$<HTMLAnchorElement>('a', results)[selected]?.click();
  }
});

let timer: number | undefined;
input.addEventListener('input', () => {
  clearTimeout(timer);
  timer = window.setTimeout(search, 120);
});

const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

async function search() {
  const query = input.value.trim();
  if (!query) {
    results.innerHTML = '';
    return;
  }
  const pf = await loadPagefind();
  if (!pf) {
    results.innerHTML = '<li class="search-empty">Search is built with the site. Run <code>npm run build</code> and <code>npm run preview</code> to try it.</li>';
    return;
  }
  // API reference pages are left out unless the chosen scope includes them.
  const filters: Record<string, string> = includeApi ? {} : { kind: 'docs' };
  if (product) filters.product = product;
  const res = await pf.search(query, { filters });
  const data = await Promise.all(res.results.slice(0, 12).map((r: any) => r.data()));
  if (input.value.trim() !== query) return;
  selected = 0;
  results.innerHTML = data.length
    ? data
        .map(
          (d: any, i: number) => `<li><a href="${d.url}" aria-selected="${i === 0}">
            <span class="result-product">${escapeHtml(d.meta.product ?? '')}</span>
            <span class="result-title">${escapeHtml(d.meta.title ?? d.url)}</span>
            <span class="result-excerpt">${d.excerpt}</span></a></li>`,
        )
        .join('')
    : `<li class="search-empty">No results for “${escapeHtml(query)}”.</li>`;
}
