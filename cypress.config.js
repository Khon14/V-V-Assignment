// Frontend/cypress.config.js
const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000', // or 3000, check your vite/react port
    viewportWidth: 1280,
    viewportHeight: 720,
  },
})