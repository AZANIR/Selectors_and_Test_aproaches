// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using CommonJS syntax:
require('./commands');

// Обробка необроблених помилок (для cross-origin скриптів)
Cypress.on('uncaught:exception', (err, runnable) => {
  // Ігноруємо помилки від зовнішніх скриптів (наприклад, реклама на demoqa.com)
  if (err.message.includes('Script error') || 
      err.message.includes('cross origin') ||
      err.message.includes('Non-Error promise rejection') ||
      err.message.includes('ResizeObserver loop')) {
    return false; // Не падаємо тест через ці помилки
  }
  return true; // В інших випадках падаємо тест
});

// Alternatively you can use CommonJS syntax:
// require('./commands')

