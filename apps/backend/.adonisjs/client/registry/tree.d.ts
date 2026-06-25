/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    auth: {
      login: typeof routes['auth.auth.login']
      signup: typeof routes['auth.auth.signup']
      logout: typeof routes['auth.auth.logout']
      get: typeof routes['auth.auth.get']
    }
  }
}
