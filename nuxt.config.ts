// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: process.env.NODE_ENV !== 'production' },
    runtimeConfig: {
        authBaseUrl: process.env.NUXT_AUTH_BASE_URL || 'https://api.escuelajs.co/api/v1',
        omdbApiKey: process.env.NUXT_OMDB_API_KEY,
        omdbBaseUrl: process.env.NUXT_OMDB_BASE_URL || 'https://www.omdbapi.com',
    },
    sitemap: {
        defaults: {
            lastmod: new Date().toISOString(),
            priority: 0.5,
            changefreq: 'weekly',
        },
    },
    robots: {
        disallow: ['/profile'],
    },
    components: [
        { path: '~/components' },
        { path: '~/widgets' },
    ],
    app: {
        head: {
            title: 'Movie app - video',
            titleTemplate: '%s | Movie',
            htmlAttrs: {
                lang: 'ru',
            },
            link: [
                { rel: 'icon', type: 'image/png', href: '/favicon-32x32.png' },
                { rel: 'manifest', crossorigin: 'anonymous', href: '/manifest.webmanifest' },
                // { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/normalize/8.0.1/normalize.min.css' }
            ],
        },
        // pageTransition: {
        //     name: 'page',
        //     mode: 'out-in',
        // }
    },
    // ssr: false,
    modules: [
      '@nuxt/eslint',
      '@nuxt/icon',
      '@pinia/nuxt',
      '@nuxtjs/sitemap',
      '@nuxtjs/robots',
    ],
    icon: {
        customCollections: [
            {
                prefix: 'icons',
                dir: './app/assets/icons',
            },
        ],
    },
});
