<template>
    <UHeader title="Test de auth" />

    <UMain class="h-[calc(100vh-500px)] flex flex-col items-center justify-center">
        <UPageSection class="w-full flex flex-col items-center justify-center">
            <div class="flex flex-col items-center justify-center w-full">
                <UPageCard class="w-full max-w-md shadow-xl">
                    <UAuthForm @submit="signup" :schema="schema" class=" flex flex-col justify-evenly" title="Inscription" :submit="{label: 'Inscription'}" icon="i-lucide-user" :providers="providers" :fields="fields">
                        <template #description>
                            Vous avez déjà un compte ? <ULink to="/auth/login" class=" text-primary font-medium">Connectez-vous !</ULink>
                        </template>
                    </UAuthForm>
                </UPageCard>
            </div>
        </UPageSection>
    </UMain>
</template>


<script setup>
import * as z from 'zod'

const { signup } = useAuth()

const schema = z.object({
    fullName: z.string('Nom entier requis'),
    email: z.string('Email requis').email('Email invalide'),
    password: z.string('Mot de passe requis').min(8, 'Doit contenir au moins 8 caractères'),
    passwordConfirmation: z.string('Confirmation requise')
}).refine(data => data.password === data.passwordConfirmation, {
    message: 'Les mots de passe ne correspondent pas',
    path: ['passwordConfirmation']
})

const fields = ref([
    {
        name: 'fullName',
        type: 'fullName',
        label: 'Nom entier',
        placeholder: 'Entrez votre nom entier',
        required: true
    },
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
    },
    {
        name: 'passwordConfirmation',
        type: 'password',
        label: 'Confirmer le mot de passe',
        placeholder: 'Confirmez votre mot de passe',
        required: true
    }
])

const providers = [{
  label: 'Google (bientôt disponible)',
  icon: 'i-logos-google-icon'
}]
</script>