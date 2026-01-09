# Модуль 5: Cypress-Cucumber-Preprocessor

## Що таке Cucumber?

**Cucumber** - це інструмент для BDD, який дозволяє писати тести у форматі Gherkin - зрозумілій для всіх мові.

## Встановлення

```bash
npm install --save-dev cypress-cucumber-preprocessor
```

## Структура feature файлів

```gherkin
Feature: Login functionality
  As a user
  I want to login to the system
  So that I can access my account

  Scenario: Successful login
    Given I am on the login page
    When I enter valid credentials
    And I click the login button
    Then I should be redirected to the dashboard
```

## Step definitions

```javascript
import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';

Given('I am on the login page', () => {
  cy.visit('https://the-internet.herokuapp.com/login');
});

When('I enter valid credentials', () => {
  cy.get('input[type="text"]').type('tomsmith');
  cy.get('input[type="password"]').type('SuperSecretPassword!');
});

When('I click the login button', () => {
  cy.get('button[type="submit"]').click();
});

Then('I should be redirected to the dashboard', () => {
  cy.url().should('include', '/secure');
});
```

## Наступні кроки

- Перегляньте [практичні приклади](./examples/) для детального вивчення

