import { Environment } from '@abp/ng.core';

const baseUrl = 'http://localhost:4200';

export const environment = {
  production: false,
  application: {
    baseUrl,
    name: 'Scola',
    logoUrl: '',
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
