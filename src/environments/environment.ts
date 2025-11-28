import { Environment } from '@abp/ng.core';

const baseUrl = 'http://localhost:4200';

export const environment = {
  production: false,
  application: {
    baseUrl,
    name: 'Scola',
    logoUrl: 'https://scola-dev-be.demo.egisg.com/images/logo/039cc6ad-c6f2-4559-ab39-7d7049b3fb44.png',
  },
  oAuthConfig: {
    issuer: 'https://localhost:44321/',
    redirectUri: baseUrl,
    clientId: 'Scola_App',
    responseType: 'code',
    scope: 'offline_access Scola',
    requireHttps: true,
  },
  apis: {
    default: {
      url: 'https://localhost:44321',
      rootNamespace: 'ISG.Scola',
    },
  },
} as Environment;
