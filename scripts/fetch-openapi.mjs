// Downloads the OpenAPI specs behind the API reference into .sources/openapi/<id>.json.
// OPENAPI_HOST fetches them from another environment, for example
// OPENAPI_HOST=https://dev-api.byfortytwo.com to preview specs that are not in production yet.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const { apiReference } = await import('../src/config/openapi.ts');
const host = (process.env.OPENAPI_HOST ?? apiReference.baseUrl).replace(/\/$/, '');
const out = join('.sources', 'openapi');

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

await Promise.all(
  apiReference.specs.map(async (spec) => {
    const url = `${host}${spec.spec}`;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const doc = await res.json();
      if (!doc.openapi || !doc.paths) throw new Error('not an OpenAPI 3 document');
      writeFileSync(join(out, `${spec.id}.json`), JSON.stringify(doc));
      console.log(`openapi: ${spec.id} <- ${url} (${Object.keys(doc.paths).length} paths)`);
    } catch (err) {
      // A missing spec must fail CI, but local dev keeps working on the rest of the site.
      const message = `openapi: could not fetch ${url}: ${err.message}`;
      if (process.env.CI) throw new Error(message);
      console.warn(message);
    }
  }),
);
