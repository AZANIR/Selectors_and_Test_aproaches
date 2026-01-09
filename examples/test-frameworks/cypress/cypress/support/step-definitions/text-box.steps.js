/**
 * Step definitions for Text Box feature file
 * Using Cypress-Cucumber-Preprocessor
 */

const { Given, When, Then } = require('cypress-cucumber-preprocessor/steps');

// Background step
Given('I open the Text Box page', () => {
  cy.visit('/text-box');
  cy.waitForPageLoad();
});

// When steps - user actions
When('I fill the {string} field with {string}', (fieldName, value) => {
  // Determine selector based on field name
  let selector;
  switch (fieldName) {
    case 'Full Name':
      selector = '#userName';
      break;
    case 'Email':
      selector = '#userEmail';
      break;
    case 'Current Address':
      selector = '#currentAddress';
      break;
    case 'Permanent Address':
      selector = '#permanentAddress';
      break;
    default:
      throw new Error(`Unknown field: ${fieldName}`);
  }
  
  cy.get(selector).clear().type(value);
});

When('I click the {string} button', (buttonText) => {
  cy.get('#submit').click();
});

// Then steps - verifications
Then('I should see the output data {string}', (expectedText) => {
  // Verify that output data contains expected text
  cy.get('#output').should('be.visible').and('contain', expectedText);
});
