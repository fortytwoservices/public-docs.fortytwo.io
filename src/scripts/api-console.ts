// "Try it" on the API reference: shows the request as curl and PowerShell, sends it from
// the browser and shows the response. The token is kept in sessionStorage, so it is shared
// by every console in the tab and gone when the tab closes.
import type { Lang } from './highlight';

// Shiki is large, so it loads the first time something needs highlighting.
async function highlightInto(pre: HTMLElement, code: string, lang: Lang | null) {
  (await import('./highlight')).highlightInto(pre, code, lang);
}

const TOKEN_KEY = 'api-reference-token';

type Request = { url: string; method: string; headers: Record<string, string>; body: string | null; contentType: string | null };

function readToken(): string {
  try {
    return sessionStorage.getItem(TOKEN_KEY) ?? '';
  } catch {
    return '';
  }
}

function saveToken(value: string) {
  try {
    value ? sessionStorage.setItem(TOKEN_KEY, value) : sessionStorage.removeItem(TOKEN_KEY);
  } catch {}
}

// Strict: for sending, so missing required parameters are flagged and stop it.
// Lenient: for the code snippets, which keep {placeholders} for what is not filled in yet.
function buildRequest(form: HTMLFormElement, strict: boolean): Request | null {
  const { method, path, base, contentType } = form.dataset as Record<string, string>;
  let ok = true;
  let url = path;
  const query = new URLSearchParams();
  const headers: Record<string, string> = {};
  for (const field of form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-in]')) {
    const value = field.value.trim();
    if (strict) {
      const missing = field.dataset.required !== undefined && !value;
      field.setAttribute('aria-invalid', String(missing));
      if (missing) ok = false;
    }
    if (!value) continue;
    const name = field.dataset.name!;
    if (field.dataset.in === 'path') url = url.replace(`{${name}}`, encodeURIComponent(value));
    if (field.dataset.in === 'query') query.append(name, value);
    if (field.dataset.in === 'header') headers[name] = value;
  }
  if (!ok) return null;
  const textarea = form.querySelector<HTMLTextAreaElement>('[data-body]');
  const body = textarea && textarea.value.trim() ? textarea.value.trim() : null;
  const qs = query.toString();
  return { url: `${base}${url}${qs ? `?${qs}` : ''}`, method, headers, body, contentType: body ? contentType || 'application/json' : null };
}

// ---------- curl ----------

const shellQuote = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;

function curl(req: Request): string {
  const lines = [`curl${req.method === 'GET' ? '' : ` -X ${req.method}`} ${shellQuote(req.url)}`, `  -H "Authorization: Bearer $TOKEN"`];
  for (const [name, value] of Object.entries(req.headers)) lines.push(`  -H ${shellQuote(`${name}: ${value}`)}`);
  if (req.body) lines.push(`  -H ${shellQuote(`Content-Type: ${req.contentType}`)}`, `  -d ${shellQuote(req.body)}`);
  return lines.join(' \\\n');
}

// ---------- PowerShell ----------

const psString = (s: string) => `'${s.replace(/'/g, "''")}'`;
const psKey = (k: string) => (/^[A-Za-z_][A-Za-z0-9_]*$/.test(k) ? k : psString(k));
const isScalar = (v: unknown) => v === null || typeof v !== 'object';

function psValue(value: unknown, indent: string): string {
  if (value === null) return '$null';
  if (typeof value === 'boolean') return value ? '$true' : '$false';
  if (typeof value === 'number') return String(value);
  if (typeof value === 'string') return psString(value);
  const inner = `${indent}    `;
  if (Array.isArray(value)) {
    if (!value.length) return '@()';
    if (value.every(isScalar)) return `@(${value.map((v) => psValue(v, inner)).join(', ')})`;
    return `@(\n${value.map((v) => `${inner}${psValue(v, inner)}`).join('\n')}\n${indent})`;
  }
  const entries = Object.entries(value as Record<string, unknown>);
  if (!entries.length) return '@{}';
  return `@{\n${entries.map(([k, v]) => `${inner}${psKey(k)} = ${psValue(v, inner)}`).join('\n')}\n${indent}}`;
}

function depth(value: unknown): number {
  if (isScalar(value)) return 0;
  return 1 + Math.max(0, ...Object.values(value as object).map(depth));
}

function powershell(req: Request): string {
  const method = req.method.charAt(0) + req.method.slice(1).toLowerCase();
  const extra = Object.entries(req.headers);
  const headers = extra.length ? `((Get-UniverseHeader) + ${psValue(Object.fromEntries(extra), '    ')})` : '(Get-UniverseHeader)';
  const args = [`-Method ${method}`, `-Uri "${req.url.replace(/[`"$]/g, '`$&')}"`, `-Headers ${headers}`];
  let prelude = '';
  if (req.body) {
    let parsed: unknown;
    let json = true;
    try {
      parsed = JSON.parse(req.body);
    } catch {
      json = false;
    }
    if (json) {
      prelude = `$body = ${psValue(parsed, '')}\n\n`;
      const d = Math.max(10, depth(parsed) + 1);
      // Piping would unroll a top-level array, so arrays go in with -InputObject.
      args.push(Array.isArray(parsed) ? `-Body (ConvertTo-Json -InputObject $body -Depth ${d})` : `-Body ($body | ConvertTo-Json -Depth ${d})`);
    } else {
      prelude = `$body = @'\n${req.body}\n'@\n\n`;
      args.push('-Body $body');
    }
    args.push(`-ContentType "${req.contentType}"`);
  }
  return `${prelude}Invoke-RestMethod ${args.join(' `\n    ')}`;
}

// ---------- Response ----------

function show(form: HTMLFormElement, status: string, body: string, error = false) {
  const result = form.querySelector<HTMLElement>('.api-try-result')!;
  const line = result.querySelector<HTMLElement>('.api-try-status')!;
  const pre = result.querySelector<HTMLElement>('pre')!;
  result.hidden = false;
  line.innerHTML = status;
  line.classList.toggle('is-error', error);
  pre.parentElement!.hidden = !body;
  let text = body;
  let json = false;
  try {
    text = JSON.stringify(JSON.parse(body), null, 2);
    json = true;
  } catch {}
  highlightInto(pre, text, json ? 'json' : null);
}

const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function mountApiConsoles(root: ParentNode = document) {
  const tokens = [...root.querySelectorAll<HTMLInputElement>('.api-token')];
  const saved = readToken();
  for (const input of tokens) {
    input.value = saved;
    input.addEventListener('input', () => {
      saveToken(input.value.trim());
      for (const other of tokens) if (other !== input) other.value = input.value;
    });
  }

  for (const form of root.querySelectorAll<HTMLFormElement>('.api-try-form')) {
    const token = form.querySelector<HTMLInputElement>('.api-token')!;
    const send = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const curlPre = form.querySelector<HTMLElement>('[data-snippet="curl"]')!.parentElement!;
    const psPre = form.querySelector<HTMLElement>('[data-snippet="powershell"]')!.parentElement!;

    // Snippets are drawn when the panel opens and redrawn as the fields change.
    let timer: number | undefined;
    const drawSnippets = () => {
      const req = buildRequest(form, false)!;
      highlightInto(curlPre, curl(req), 'shellscript');
      highlightInto(psPre, powershell(req), 'powershell');
    };
    form.closest('details')!.addEventListener('toggle', (e) => {
      if ((e.target as HTMLDetailsElement).open) drawSnippets();
    });
    form.addEventListener('input', (e) => {
      if (e.target === token) return;
      clearTimeout(timer);
      timer = window.setTimeout(drawSnippets, 150);
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const req = buildRequest(form, true);
      if (!req) {
        show(form, 'Fill in the required parameters.', '', true);
        return;
      }
      const headers = { ...req.headers };
      const bare = token.value.trim().replace(/^bearer\s+/i, '');
      if (bare) headers.Authorization = `Bearer ${bare}`;
      if (req.contentType) headers['Content-Type'] = req.contentType;
      send.disabled = true;
      const started = performance.now();
      try {
        const res = await fetch(req.url, { method: req.method, headers, body: req.body, signal: AbortSignal.timeout(30_000) });
        const ms = Math.round(performance.now() - started);
        const text = await res.text();
        show(form, `<strong>${res.status}</strong> ${escapeHtml(res.statusText)} · ${ms} ms`, text || '(empty response)', !res.ok);
      } catch (err) {
        const timedOut = err instanceof DOMException && err.name === 'TimeoutError';
        show(
          form,
          timedOut
            ? 'The request timed out after 30 seconds.'
            : 'The browser could not complete the request. The API may not accept requests from this site (CORS), or the network blocked it. Run the curl or PowerShell command above in a terminal instead.',
          '',
          true,
        );
      } finally {
        send.disabled = false;
      }
    });
  }
}
