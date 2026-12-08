import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import { apiReference, type ApiSpec } from '../config/openapi';
import { renderMarkdown } from './markdown';

// Reads the specs fetched by scripts/fetch-openapi.mjs and turns them into the
// galaxy > object type (tag) > operation tree the API reference renders.

const METHODS = ['get', 'post', 'put', 'patch', 'delete', 'head', 'options'] as const;
const MAX_DEPTH = 6;

export type SchemaNode = {
  type: string;
  description: string | null;
  nullable: boolean;
  readOnly: boolean;
  deprecated: boolean;
  enum: string[] | null;
  default: string | null;
  properties: { name: string; required: boolean; schema: SchemaNode }[];
  // Set when the node stops here because the schema refers back to itself.
  circular: boolean;
};

export type Parameter = { name: string; in: string; required: boolean; description: string | null; schema: SchemaNode };
export type Body = { contentType: string; required: boolean; description: string | null; schema: SchemaNode; example: string | null };
export type Response = { status: string; description: string; contentType: string | null; schema: SchemaNode | null; example: string | null };

export type Operation = {
  id: string;
  method: string;
  path: string;
  title: string;
  titleIsPath: boolean;
  description: string | null;
  deprecated: boolean;
  parameters: Parameter[];
  body: Body | null;
  responses: Response[];
  // Any one of these roles or scopes is enough. Null when the spec does not say.
  scopes: string[] | null;
};

export type Tag = { name: string; slug: string; title: string; description: string | null; operations: Operation[] };

export type Galaxy = ApiSpec & { title: string; version: string; specUrl: string; tags: Tag[]; operationCount: number };

type Json = any;

const markdown = unified().use(remarkParse).use(remarkGfm).use(remarkRehype).use(rehypeStringify);

// Spec text is CommonMark. Raw HTML is dropped (remark-rehype's default), since the specs come from outside this repo.
export function md(text: string | null): string {
  return text ? String(markdown.processSync(text)) : '';
}

// Our own Markdown, rendered like the docs pages: building blocks, code blocks with copy buttons, heading anchors.
// Links must be site paths (/identity-universe/...), since these pages have no file to resolve relative links from.
export async function siteMarkdown(source: string): Promise<string> {
  const ctx = { dir: apiReference.path, resolvePage: () => null, isDir: () => false, assetFile: () => null };
  return (await renderMarkdown(source, ctx)).html;
}

export function codeBlock(lang: string, code: string): Promise<string> {
  const fence = '~~~~~~';
  return siteMarkdown(`${fence}${lang}\n${code}\n${fence}`);
}

function kebab(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .replace(/[^A-Za-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();
}

function words(name: string): string {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2');
}

function resolver(doc: Json) {
  return (node: Json): { schema: Json; ref: string | null } => {
    let ref: string | null = null;
    let schema = node;
    for (let i = 0; schema?.$ref && i < 20; i++) {
      ref = schema.$ref.split('/').pop();
      schema = schema.$ref.replace(/^#\//, '').split('/').reduce((o: Json, k: string) => o?.[decodeURIComponent(k.replace(/~1/g, '/').replace(/~0/g, '~'))], doc);
    }
    return { schema: schema ?? {}, ref };
  };
}

function mergeAllOf(schema: Json, resolve: ReturnType<typeof resolver>): Json {
  if (!schema.allOf) return schema;
  const parts = schema.allOf.map((p: Json) => mergeAllOf(resolve(p).schema, resolve));
  return {
    ...schema,
    allOf: undefined,
    type: schema.type ?? parts.find((p: Json) => p.type)?.type,
    properties: Object.assign({}, ...parts.map((p: Json) => p.properties), schema.properties),
    required: [...parts.flatMap((p: Json) => p.required ?? []), ...(schema.required ?? [])],
  };
}

function typeLabel(schema: Json, ref: string | null, resolve: ReturnType<typeof resolver>): string {
  const variants = schema.oneOf ?? schema.anyOf;
  if (variants) return variants.map((v: Json) => typeLabel(resolve(v).schema, resolve(v).ref, resolve)).join(' or ');
  if (schema.type === 'array' && schema.items) {
    const item = resolve(schema.items);
    return `array of ${typeLabel(item.schema, item.ref, resolve)}`;
  }
  if (schema.type === 'object' || schema.properties) return ref ?? 'object';
  const base = schema.type ?? (ref ? ref : 'any');
  return schema.format ? `${base} (${schema.format})` : base;
}

function schemaNode(raw: Json, resolve: ReturnType<typeof resolver>, seen: string[] = []): SchemaNode {
  const { schema: resolved, ref } = resolve(raw);
  const schema = mergeAllOf(resolved, resolve);
  const circular = ref !== null && seen.includes(ref);
  const node: SchemaNode = {
    type: typeLabel(schema, ref, resolve),
    description: raw.description ?? schema.description ?? null,
    nullable: Boolean(schema.nullable || raw.nullable),
    readOnly: Boolean(schema.readOnly),
    deprecated: Boolean(schema.deprecated || raw.deprecated),
    enum: schema.enum?.map(String) ?? (schema.type === 'array' ? resolve(schema.items ?? {}).schema.enum?.map(String) : null) ?? null,
    default: schema.default !== undefined ? JSON.stringify(schema.default) : null,
    properties: [],
    circular,
  };
  if (circular || seen.length >= MAX_DEPTH) return node;
  const next = ref ? [...seen, ref] : seen;
  const target = schema.type === 'array' && schema.items ? mergeAllOf(resolve(schema.items).schema, resolve) : schema;
  const itemRef = schema.type === 'array' && schema.items ? resolve(schema.items).ref : null;
  if (itemRef && next.includes(itemRef)) return { ...node, circular: true };
  const required = new Set<string>(target.required ?? []);
  node.properties = Object.entries(target.properties ?? {}).map(([name, prop]) => ({
    name,
    required: required.has(name),
    schema: schemaNode(prop, resolve, itemRef ? [...next, itemRef] : next),
  }));
  return node;
}

const SAMPLE_STRING: Record<string, string> = {
  uuid: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  'date-time': '2026-01-01T12:00:00Z',
  date: '2026-01-01',
  email: 'user@example.com',
  uri: 'https://example.com',
  hostname: 'example.com',
};

function example(raw: Json, resolve: ReturnType<typeof resolver>, seen: string[] = []): unknown {
  const { schema: resolved, ref } = resolve(raw);
  if (ref && seen.includes(ref)) return {};
  const next = ref ? [...seen, ref] : seen;
  const schema = mergeAllOf(resolved, resolve);
  if (schema.example !== undefined) return schema.example;
  if (schema.default !== undefined) return schema.default;
  if (schema.enum?.length) return schema.enum[0];
  const variants = schema.oneOf ?? schema.anyOf;
  if (variants?.length) return example(variants[0], resolve, next);
  if (schema.type === 'array') return schema.items ? [example(schema.items, resolve, next)] : [];
  if (schema.type === 'object' || schema.properties) {
    if (next.length > MAX_DEPTH) return {};
    const out: Record<string, unknown> = {};
    for (const [name, prop] of Object.entries<Json>(schema.properties ?? {})) {
      if (resolve(prop).schema.readOnly) continue;
      out[name] = example(prop, resolve, next);
    }
    if (!schema.properties && schema.additionalProperties && typeof schema.additionalProperties === 'object') {
      out.key = example(schema.additionalProperties, resolve, next);
    }
    return out;
  }
  if (schema.type === 'string') return SAMPLE_STRING[schema.format] ?? 'string';
  if (schema.type === 'integer' || schema.type === 'number') return 0;
  if (schema.type === 'boolean') return true;
  return null;
}

// Prefer JSON when an operation offers several media types (ASP.NET lists text/json and text/plain too).
function pickContent(content: Json): [string, Json] | null {
  const entries = Object.entries<Json>(content ?? {});
  if (!entries.length) return null;
  return entries.find(([t]) => t === 'application/json') ?? entries.find(([t]) => t.includes('json')) ?? entries[0];
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[{}]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function scopesOf(op: Json, doc: Json): string[] | null {
  const requirements: Json[] | undefined = op.security ?? doc.security;
  if (!requirements) return null;
  const scopes = [...new Set(requirements.flatMap((r) => Object.values<string[]>(r).flat()))];
  return scopes.length ? scopes : null;
}

function loadGalaxy(spec: ApiSpec, doc: Json): Galaxy {
  const resolve = resolver(doc);
  const declared: Json[] = doc.tags ?? [];
  const tags = new Map<string, Tag>(declared.map((t) => [t.name, { name: t.name, slug: kebab(t.name), title: words(t.name), description: t.description ?? null, operations: [] }]));
  const used = new Set<string>();

  for (const [path, item] of Object.entries<Json>(doc.paths ?? {})) {
    for (const method of METHODS) {
      const op = item[method];
      if (!op) continue;
      const tagName: string = op.tags?.[0] ?? 'Other';
      if (!tags.has(tagName)) tags.set(tagName, { name: tagName, slug: kebab(tagName), title: words(tagName), description: null, operations: [] });

      const params: Json[] = [...(item.parameters ?? []), ...(op.parameters ?? [])].map((p) => resolve(p).schema);
      const parameters = params
        .filter((p, i) => params.findIndex((q) => q.name === p.name && q.in === p.in) === i)
        .map((p) => ({
          name: p.name,
          in: p.in,
          required: Boolean(p.required || p.in === 'path'),
          description: p.description ?? null,
          schema: schemaNode(p.schema ?? {}, resolve),
        }));

      const requestBody = op.requestBody ? resolve(op.requestBody).schema : null;
      const bodyContent = requestBody ? pickContent(requestBody.content) : null;
      const body: Body | null = bodyContent
        ? {
            contentType: bodyContent[0],
            required: Boolean(requestBody.required),
            description: requestBody.description ?? null,
            schema: schemaNode(bodyContent[1].schema ?? {}, resolve),
            example: bodyContent[1].schema ? JSON.stringify(bodyContent[1].example ?? example(bodyContent[1].schema, resolve), null, 2) : null,
          }
        : null;

      const responses: Response[] = Object.entries<Json>(op.responses ?? {}).map(([status, r]) => {
        const res = resolve(r).schema;
        const content = pickContent(res.content);
        const schema = content?.[1].schema;
        return {
          status,
          description: res.description ?? '',
          contentType: content?.[0] ?? null,
          schema: schema ? schemaNode(schema, resolve) : null,
          example: schema ? JSON.stringify(content![1].example ?? example(schema, resolve), null, 2) : null,
        };
      });

      const summary: string | undefined = op.summary?.trim().replace(/\.$/, '');
      const title = summary || `${method.toUpperCase()} ${path}`;
      let id = slugify(summary ? title : `${method} ${path}`) || method;
      while (used.has(id)) id = `${id}-2`;
      used.add(id);

      tags.get(tagName)!.operations.push({
        id,
        method,
        path,
        title,
        titleIsPath: !summary,
        description: op.description && op.description.trim().replace(/\.$/, '') !== summary ? op.description : null,
        deprecated: Boolean(op.deprecated),
        parameters,
        body,
        responses,
        scopes: scopesOf(op, doc),
      });
    }
  }

  const list = [...tags.values()].filter((t) => t.operations.length);
  return {
    ...spec,
    title: doc.info?.title ?? spec.name,
    version: doc.info?.version ?? '',
    specUrl: `${apiReference.baseUrl}${spec.spec}`,
    tags: list,
    operationCount: list.reduce((n, t) => n + t.operations.length, 0),
  };
}

let cache: Galaxy[] | null = null;

export function getGalaxies(): Galaxy[] {
  if (cache && !import.meta.env.DEV) return cache;
  const dir = join(process.cwd(), '.sources', 'openapi');
  cache = apiReference.specs.flatMap((spec) => {
    const file = join(dir, `${spec.id}.json`);
    return existsSync(file) ? [loadGalaxy(spec, JSON.parse(readFileSync(file, 'utf8')))] : [];
  });
  return cache;
}

export function apiUrl(...parts: string[]): string {
  return `/${[apiReference.path, ...parts].join('/')}/`;
}
