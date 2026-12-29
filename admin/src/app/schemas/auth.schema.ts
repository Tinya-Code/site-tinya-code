import type { AuthSchema } from '@tinya-code/gas-admin-ui';

export const authSchema: AuthSchema = {
  providers: ['google'],
  loginFields: [],
  redirectAfterLogin: '/dashboard',
  rememberMe: false,
  firebase: {
    exchangeEndpoint: '/auth/firebase',
  },
};
