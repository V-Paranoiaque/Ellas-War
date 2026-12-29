import { AuthConfig } from 'angular-oauth2-oidc';
import { environment } from '../environments/environment';

export type OauthProvider = 'google' | 'microsoft';

/** Socket event sending the ID token of each provider to the server */
export const oauthEvents: Record<OauthProvider, string> = {
  google: 'mobileGoogle',
  microsoft: 'mobileMicrosoft',
};

const providers = {
  google: {
    issuer: 'https://accounts.google.com',
    loginUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
    clientId: environment.google.client_id,
    responseType: 'id_token token',
  },
  microsoft: {
    issuer: 'https://login.microsoftonline.com/common/v2.0',
    loginUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
    clientId: environment.microsoft.client_id,
    responseType: 'id_token',
  },
};

/** Login settings of a provider, coming back on the website at this url */
export function oauthConfig(provider: OauthProvider, url: string) {
  return {
    ...providers[provider],
    redirectUri: url + '/auth/' + provider,
    scope: 'openid profile email',
    strictDiscoveryDocumentValidation: false,
  } satisfies AuthConfig;
}
