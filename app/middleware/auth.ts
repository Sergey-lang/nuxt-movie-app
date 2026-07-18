export default defineNuxtRouteMiddleware(async (to) => {
    const authStore = useAuthStore();
    const user = await authStore.fetchSession();

    if (!user) {
        return navigateTo({
            path: '/auth/login',
            query: { redirect: to.fullPath },
        });
    }
});
