import { createTuyau } from '@tuyau/core/client'
import { registry } from '@api-starter-kit/backend/registry'

export default defineNuxtPlugin(() => {
  // ⬇️ Récupère les cookies de la requête entrante (SSR uniquement)
  const headers = useRequestHeaders(['cookie'])

  const api = createTuyau({
    baseUrl: 'http://localhost:3333',
    registry,
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      // Transmet le cookie de session au serveur Adonis lors du SSR
      ...headers,
    },
  })

  return {
    provide: {
      api,
    },
  }
})