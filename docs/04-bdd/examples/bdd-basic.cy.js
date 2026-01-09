/**
 * Файл: docs/04-bdd/examples/bdd-basic.cy.js
 * 
 * Базові приклади BDD підходу в Cypress з використанням Given-When-Then структури.
 */

describe('BDD - Базові приклади', () => {
  
  describe('Сценарій: Успішний логін', () => {
    
    it('Користувач може залогінитися з валідними даними', () => {
      // Given: Користувач знаходиться на сторінці логіну
      cy.visit('https://the-internet.herokuapp.com/login');
      cy.get('input[type="text"]').should('be.visible');
      cy.get('input[type="password"]').should('be.visible');
      
      // When: Користувач вводить валідні дані та натискає кнопку Login
      cy.get('input[type="text"]').type('tomsmith');
      cy.get('input[type="password"]').type('SuperSecretPassword!');
      cy.get('button[type="submit"]').click();
      
      // Then: Користувач перенаправляється на secure area
      cy.url().should('include', '/secure');
      cy.contains('You logged into a secure area!').should('be.visible');
    });
  });
  
  describe('Сценарій: Невдалий логін', () => {
    
    it('Користувач бачить помилку при невалідних даних', () => {
      // Given: Користувач знаходиться на сторінці логіну
      cy.visit('https://the-internet.herokuapp.com/login');
      
      // When: Користувач вводить невалідні дані та натискає кнопку Login
      cy.get('input[type="text"]').type('invalid_user');
      cy.get('input[type="password"]').type('wrong_password');
      cy.get('button[type="submit"]').click();
      
      // Then: Користувач бачить повідомлення про помилку
      cy.contains('Your username is invalid!').should('be.visible');
      cy.url().should('include', '/login');
    });
  });
});

