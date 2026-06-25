export const useAuth = () => {
    const toast = useToast()
    const { $api } = useNuxtApp()


    const signup = async (values: any) => {
        const { fullName, email, password, passwordConfirmation } = values.data

        try {
            const res = await $api.api.auth.auth.signup({body: {fullName, email, password, passwordConfirmation}})
            navigateTo('/dashboard')
            toast.add({
                title: 'Succès',
                description: 'Vous avez été inscrit avec succès.',
                color: 'primary'
            })
        } catch(err) {
            console.log(err)
            toast.add({
                title: 'Erreur',
                description: 'Erreur lors de l\'inscription.',
                color: 'error'
            })
        }
    }


    const login = async (values: any) => {
        const { email, password } = values.data

        try {
            const res = await $api.api.auth.auth.login({body: {email, password}})
            navigateTo('/dashboard')
            toast.add({
                title: 'Succès',
                description: 'Vous avez été connecté avec succès.',
                color: 'primary'
            })
        } catch(err) {
            console.log(err)
            toast.add({
                title: 'Erreur',
                description: 'Erreur lors de la connexion.',
                color: 'error'
            })
        }
    }


    const logout = async () => {
        try {
            const res = await $api.api.auth.auth.logout({})
            navigateTo('/auth/login')
            toast.add({
                title: 'Succès',
                description: 'Vous avez bien été déconnecté.',
                color: 'primary'
            })
        } catch(err) {
            console.log(err)
            toast.add({
                title: 'Erreur',
                description: 'Erreur lors de la déconnexion.',
                color: 'error'
            })
        }
    }


    const getUser = async () => {
        try {
            const res = await $api.api.auth.auth.get({})
            return res.data.user
        } catch(err) {
            console.log(err)
            toast.add({
                title: 'Erreur',
                description: 'Erreur lors de la récupération de l\'utilisateur.',
                color: 'error'
            })
        }
    }


    return {
        signup,
        login,
        logout,
        getUser
    }
}