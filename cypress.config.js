const { defineConfig } = require('cypress')

module.exports = defineConfig({
  pageLoadTimeout: 120000,
  defaultCommandTimeout: 10000,

  e2e: {
    baseUrl: 'https://www.kabum.com.br',

    setupNodeEvents(on, config) {
      // Configurações de eventos
    },
  },
})