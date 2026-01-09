/**
 * Файл: docs/03-ddt/examples/ddt-fixtures.cy.js
 * 
 * Приклади використання Data-Driven Testing з fixtures в Cypress.
 * 
 * Як запустити:
 * 1. Перейдіть в папку examples/test-frameworks/cypress
 * 2. Запустіть: npx cypress open
 * 3. Виберіть цей файл або скопіюйте код в новий тест
 */

describe('Data-Driven Testing з fixtures', () => {
  
  /**
   * ПРИКЛАД 1: Використання fixtures для тестування логіну
   * 
   * Переваги:
   * - Дані зберігаються окремо від коду
   * - Легко додавати нові тестові випадки
   * - Один тест для багатьох сценаріїв
   */
  
  it('Приклад 1: Тестування логіну з різними користувачами', () => {
    // Завантажуємо дані з fixtures/users.json
    cy.fixture('users').then(users => {
      // Проходимо по кожному користувачу
      users.forEach(user => {
        cy.visit('https://the-internet.herokuapp.com/login');
        
        // Використовуємо дані з fixtures
        cy.get('input[type="text"]').type(user.username);
        cy.get('input[type="password"]').type(user.password);
        cy.get('button[type="submit"]').click();
        
        // Перевіряємо очікуваний результат на основі даних
        if (user.expected === 'success') {
          cy.url().should('include', '/secure');
          cy.contains('You logged into a secure area!').should('be.visible');
        } else {
          cy.contains('Your username is invalid!').should('be.visible');
        }
      });
    });
  });
  
  /**
   * ПРИКЛАД 2: Використання fixtures для тестування форми
   * 
   * Демонструє використання різних наборів даних для однієї форми
   */
  
  it('Приклад 2: Тестування форми з різними даними', () => {
    // Завантажуємо дані з fixtures/form-data.json
    cy.fixture('form-data').then(formData => {
      formData.forEach(data => {
        cy.visit('https://the-internet.herokuapp.com/login');
        
        // Заповнюємо форму даними з fixtures
        if (data.username) {
          cy.get('input[type="text"]').type(data.username);
        }
        if (data.password) {
          cy.get('input[type="password"]').type(data.password);
        }
        
        cy.get('button[type="submit"]').click();
        
        // Перевіряємо результат на основі очікувань
        if (data.shouldSucceed) {
          cy.url().should('include', '/secure');
        } else {
          cy.url().should('include', '/login');
        }
      });
    });
  });
  
  /**
   * ПРИКЛАД 3: Використання fixtures з beforeEach
   * 
   * Демонструє завантаження даних один раз для всіх тестів
   */
  
  let testUsers;
  
  beforeEach(() => {
    // Завантажуємо дані один раз перед кожним тестом
    cy.fixture('users').then(users => {
      testUsers = users;
    });
  });
  
  it('Приклад 3: Використання даних з beforeEach', () => {
    // Використовуємо дані, завантажені в beforeEach
    const user = testUsers[0]; // Беремо першого користувача
    
    cy.visit('https://the-internet.herokuapp.com/login');
    cy.get('input[type="text"]').type(user.username);
    cy.get('input[type="password"]').type(user.password);
    cy.get('button[type="submit"]').click();
    
    cy.url().should('include', '/secure');
  });
});

/**
 * Типові помилки та рішення:
 * 
 * 1. Помилка: "fixture file not found"
 *    Рішення: Переконайтеся, що файл знаходиться в cypress/fixtures/
 * 
 * 2. Помилка: "Cannot read property of undefined"
 *    Рішення: Перевірте структуру JSON файлу, переконайтеся що всі поля існують
 * 
 * 3. Помилка: "Test timeout"
 *    Рішення: Додайте cy.wait() або перевірте, що дані коректні
 */

