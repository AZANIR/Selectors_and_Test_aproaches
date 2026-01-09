const { defineConfig } = require('cypress');
const cucumber = require('cypress-cucumber-preprocessor').default;

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://demoqa.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: false,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    // Вказуємо, що тести можуть бути як .cy.js, так і .feature
    specPattern: 'cypress/e2e/**/*.{js,feature}',
    setupNodeEvents(on, config) {
      // Підтримка Cucumber preprocessor для BDD тестів
      on('file:preprocessor', cucumber());
      return config;
    },
  },
});

