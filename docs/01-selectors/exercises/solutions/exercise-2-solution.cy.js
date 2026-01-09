/**
 * Рішення Вправи 2: Селектори з атрибутами
 * 
 * Це рішення демонструє правильний підхід до виконання вправи 2.
 */

describe('Вправа 2: Селектори з атрибутами - Рішення', () => {
  
  it('Виконує логін через форму з використанням CSS селекторів', () => {
    // Крок 1: Відкриваємо сторінку логіну
    cy.visit('https://the-internet.herokuapp.com/login');
    
    // Крок 2: Знаходимо поле введення username за допомогою CSS селектора з атрибутом type
    // CSS селектор: input[type="text"] - знаходить input з type="text"
    cy.get('input[type="text"]')
      // Перевіряємо, що поле існує та видиме
      .should('exist')
      .and('be.visible')
      // Крок 3: Вводимо значення "tomsmith" в поле username
      .type('tomsmith');
    
    // Крок 4: Знаходимо поле введення password за допомогою CSS селектора з атрибутом type
    // CSS селектор: input[type="password"] - знаходить input з type="password"
    cy.get('input[type="password"]')
      // Перевіряємо, що поле існує та видиме
      .should('exist')
      .and('be.visible')
      // Крок 5: Вводимо значення "SuperSecretPassword!" в поле password
      .type('SuperSecretPassword!');
    
    // Крок 6: Знаходимо кнопку Login за допомогою CSS селектора
    // CSS селектор: button[type="submit"] - знаходить button з type="submit"
    cy.get('button[type="submit"]')
      // Перевіряємо, що кнопка існує та видима
      .should('exist')
      .and('be.visible')
      // Крок 7: Клікаємо на кнопку Login
      .click();
    
    // Крок 8: Перевіряємо, що відбувся перехід на сторінку /secure
    // Використовуємо cy.url() для отримання поточного URL
    cy.url()
      // Перевіряємо, що URL містить "/secure"
      .should('include', '/secure');
    
    // Додаткова перевірка: перевіряємо наявність повідомлення про успішний вхід
    cy.contains('You logged into a secure area!')
      .should('be.visible');
  });
});

/**
 * Пояснення рішення:
 * 
 * 1. cy.get('input[type="text"]') - CSS селектор з атрибутом
 *    - input - тег елемента
 *    - [type="text"] - атрибут зі значенням
 * 
 * 2. .type('text') - вводить текст в поле
 * 
 * 3. cy.get('button[type="submit"]') - знаходить кнопку submit
 * 
 * 4. .click() - виконує клік на елементі
 * 
 * 5. cy.url().should('include', '/secure') - перевіряє URL
 * 
 * Альтернативні підходи:
 * - Можна використати cy.get('#username') якщо є ID
 * - Можна використати cy.get('input[name="username"]') якщо є name атрибут
 * - Можна використати cy.contains('button', 'Login') для пошуку кнопки за текстом
 */

