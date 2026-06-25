import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'pages/about.html'),
        careers: resolve(__dirname, 'pages/careers.html'),
        contact: resolve(__dirname, 'pages/contact.html'),
        cookie: resolve(__dirname, 'pages/cookie.html'),
        privacy: resolve(__dirname, 'pages/privacy.html'),
        serviceDetail: resolve(__dirname, 'pages/service-detail.html'),
        services: resolve(__dirname, 'pages/services.html'),
        terms: resolve(__dirname, 'pages/terms.html'),
        work: resolve(__dirname, 'pages/work.html')
      }
    }
  }
})
