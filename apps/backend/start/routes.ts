/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'

router.get('/', () => {
  return { hello: 'world' }
})

router.group(() => {
  router.group(() => {
    router.post('login', [controllers.Auth, 'login'])
    router.post('signup', [controllers.Auth, 'signup'])
    router.post('logout', [controllers.Auth, 'logout']).use(middleware.auth())
    router.get('get', [controllers.Auth, 'get']).use(middleware.auth())
  }).prefix('auth').as('auth')

}).prefix('/api/v1')
