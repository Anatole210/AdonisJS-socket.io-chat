<template>
    <UHeader title="Test de auth">
        <template #right>
            <UButton @click="logout" label="Déconnexion" color="error" variant="outline" />
        </template>
    </UHeader>

    <UMain class="flex flex-col gap-5 items-center justify-center">
        <h2 v-if="user" class="text-5xl">Bonjour {{ user.fullName }} !</h2>
    </UMain>
</template>


<script setup>
const { getUser, logout } = useAuth()

const { data: user } = await useAsyncData('user', () => getUser())

definePageMeta({
    middleware: ['check-auth']
})
</script>