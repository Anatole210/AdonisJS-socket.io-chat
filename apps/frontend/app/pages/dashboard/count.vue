<template>
    <UHeader title="Test de auth">
        <template #right>
            <UButton @click="logout" label="Déconnexion" color="error" variant="outline" />
        </template>
    </UHeader>

    <UMain class="flex flex-col gap-5 items-center justify-center">
        <h2>Bienvenue sur le counter, il y a actuellement : {{ usersCount }} personne{{ usersCount > 1 ? 's' : '' }}</h2>
    </UMain>
</template>


<script setup>
const { getUser, logout } = useAuth()
const { $socket } = useNuxtApp()

const usersCount = ref(0)

onMounted(() => {
  $socket.on('users_count', (count) => {
    usersCount.value = count
  })
})

onUnmounted(() => {
  $socket.off('users_count')
})

const { data: user } = await useAsyncData('user', () => getUser())

definePageMeta({
  middleware: ['check-auth']
})
</script>