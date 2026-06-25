<template>
    <UHeader title="Test de auth" />

    <UMain class="h-[calc(100vh-500px)] flex flex-col items-center justify-center">
        <UPageSection class="w-full flex flex-col items-center justify-center">
            <div class="flex flex-col items-center justify-center w-full">
                <UPageCard class="w-full max-w-md shadow-xl">
                    <UAuthForm @submit="login" :schema="schema" class=" flex flex-col justify-evenly" title="Connexion" :submit="{label: 'Connexion'}" icon="i-lucide-user" :providers="providers" :fields="fields">
                        <template #description>
                            Vous pas encore de compte ? <ULink to="/auth/signup" class=" text-primary font-medium">Inscrivez-vous !</ULink>
                        </template>
                    </UAuthForm>
                </UPageCard>
            </div>
        </UPageSection>
    </UMain>
</template>


<script setup>
import * as z from 'zod'

const { login } = useAuth()

const schema = z.object({
    email: z.string('Email requis').email('Email invalide'),
    password: z.string('Mot de passe requis').min(8, 'Doit contenir au moins 8 caractères')
})

const fields = ref([
    {
        name: 'email',
        type: 'email',
        label: 'Email',
        placeholder: 'Entrez votre email',
        required: true
    },
    {
        name: 'password',
        type: 'password',
        label: 'Mot de passe',
        placeholder: 'Entrez votre mot de passe',
        required: true
    }
])

const providers = [{
  label: 'Google (bientôt disponible)',
  icon: 'i-logos-google-icon'
}]
</script>