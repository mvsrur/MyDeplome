// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    "@nuxtjs/tailwindcss", 
    "@nuxtjs/i18n"
  ],
  i18n: {
    vueI18n: './i18n.config.js',
    locales: ['tj','ru', 'en'], 
    defaultLocale: 'ru'
  },

  css: ['animate.css'],
  plugins: ['/plugins/Swiper.js']
});