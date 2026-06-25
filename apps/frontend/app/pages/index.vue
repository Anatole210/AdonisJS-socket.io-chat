<template>
    <UHeader title="Test de auth" />

    <UMain class="flex flex-col items-center justify-center gap-5">
        <UButton label="Connexion" to="/auth/login" />
        <p>ou</p>
        <UButton label="Inscription" to="/auth/signup" />
    </UMain>
</template>