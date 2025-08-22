<script setup lang="ts">
import '~/assets/css/main.css';
import Container from '~/shared/ui/Container.vue';
import HeaderLayout from '~/widgets/HeaderLayout/HeaderLayout.vue';
</script>

<template>
    <NuxtLayout>
        <Container>
            <HeaderLayout />
            <main>
                <NuxtPage />
            </main>
        </Container>
    </NuxtLayout>
</template>
я
