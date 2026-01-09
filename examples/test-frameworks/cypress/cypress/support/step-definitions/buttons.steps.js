/**
 * Step definitions for Buttons feature file
 * Using Cypress-Cucumber-Preprocessor
 */

const { Given, When, Then } = require('cypress-cucumber-preprocessor/steps');

// Background step
Given('I open the Buttons page', () => {
  cy.visit('/buttons');
  cy.waitForPageLoad();
});

// When steps - user actions
When('I perform double click on {string} button', (buttonText) => {
  cy.get('#doubleClickBtn').dblclick();
});

When('I perform right click on {string} button', (buttonText) => {
  cy.get('#rightClickBtn').rightclick();
});

When('I perform click on {string} button', (buttonText) => {
  // Find "Click Me" button - it's the third button with class btn-primary
  cy.get('div.mt-4 button.btn-primary').eq(2).click();
});

// Then steps - verifications
Then('I should see message {string}', (expectedMessage) => {
  // Verify that message is visible on the page
  cy.contains(expectedMessage).should('be.visible');
});
