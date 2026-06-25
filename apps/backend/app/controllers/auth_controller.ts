import User from '#models/user'
import { loginValidator, signupValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class AuthController {
    async login({ request, response, auth }: HttpContext) {
        const { email, password } = await request.validateUsing(loginValidator)

        const user = await User.verifyCredentials(email, password)
        await auth.use('web').login(user)

        return response.ok({
            ok: true,
            data: {
                message: 'Succès pour la connexion de l\'utilisateur',
                user: user
            }
        })
    }


    async signup({ request, response, auth }: HttpContext) {
        const { fullName, email, password } = await request.validateUsing(signupValidator)

        const user = await User.create({ fullName, email, password })
        await auth.use('web').login(user)

        return response.created({
            ok: true,
            data: {
                message: 'Succès pour l\'inscription de l\'utilisateur.',
                user: user
            }
        })
    }


    async logout({ auth, response }: HttpContext) {
        await auth.use('web').logout()

        return response.ok({
            ok: true,
            data: {
                message: 'Succès pour la déconnexion.'
            }
        })
    }


    async get({ auth, response }: HttpContext) {
        const user = auth.getUserOrFail()

        return response.ok({
            ok: true,
            data: {
                message: 'Le profil a bien été récuperé.',
                user: user
            }
        })
    }
}