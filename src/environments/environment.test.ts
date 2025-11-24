import { Environment } from '@abp/ng.core';
const baseUrl = 'https://scola-test-fe.demo.egisg.com';
export const environment = {
  production: true,
  application: {
    baseUrl,
    name: 'Scola',
    logoUrl: '',
  },
  oAuthConfig: {
    issuer: 'https://scola-test-be.demo.egisg.com/',
    redirectUri: baseUrl,
    clientId: 'Scola_App',
    responseType: 'code',
    scope: 'offline_access Scola',
    requireHttps: true
  },
  apis: {
    default: {
      url: 'https://scola-test-be.demo.egisg.com',
      rootNamespace: 'ISG.Scola',
    },
  },
} as Environment;