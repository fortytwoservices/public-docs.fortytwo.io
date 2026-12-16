// The Identity Universe API reference at /identity-universe/api/. Each spec is one
// galaxy in the sidebar; scripts/fetch-openapi.mjs downloads them at build time,
// so the reference follows the live APIs. Order here is the sidebar order.
export type ApiSpec = {
  id: string;
  name: string;
  icon: string;
  // Path of the OpenAPI JSON on baseUrl.
  spec: string;
};

export const apiReference = {
  product: 'identity-universe',
  path: 'identity-universe/api',
  baseUrl: 'https://api.fortytwo.io',
  tokenScope: 'https://api.fortytwo.io/.default',
  specs: [
    { id: 'iam-core', name: 'IAM Core', icon: 'database', spec: '/iamcore/swagger/v1/swagger.json' },
    { id: 'collections', name: 'Collections', icon: 'layers', spec: '/collections-criteria/swagger/v1/swagger.json' },
    { id: 'group-link', name: 'Group link', icon: 'users-collaboration', spec: '/group-link/swagger/v1/swagger.json' },
    { id: 'organization', name: 'Organization', icon: 'users', spec: '/organization/swagger/v1/swagger.json' },
    { id: 'change-email', name: 'Change email', icon: 'mail', spec: '/changeemail/swagger/v1/swagger.json' },
    { id: 'education', name: 'Education', icon: 'graduation-cap', spec: '/education/swagger/v1/swagger.json' },
    { id: 'notifications', name: 'Notifications', icon: 'info', spec: '/notifications/swagger/v1/swagger.json' },
    { id: 'workflows', name: 'Workflows', icon: 'clipboard-check', spec: '/events-manager/swagger/v1/swagger.json' },
  ] satisfies ApiSpec[],
};
