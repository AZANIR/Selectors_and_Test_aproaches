/**
 * Рішення Вправи 3: Складні селектори та навігація
 * 
 * Це рішення демонструє правильний підхід до виконання вправи 3.
 */

describe('Вправа 3: Складні селектори та навігація - Рішення', () => {
  
  it('Виконує навігацію та перевірку структури сторінки', () => {
    // Крок 1: Відкриваємо головну сторінку
    cy.visit('https://the-internet.herokuapp.com/');
    
    // Крок 2: Знаходимо всі посилання на сторінці за допомогою CSS селектора
    // CSS селектор: a - знаходить всі посилання
    cy.get('a')
      // Крок 3: Перевіряємо, що кількість посилань більше 0
      .should('have.length.greaterThan', 0);
    
    // Крок 4: Знаходимо перше посилання за допомогою методу first()
    // Альтернатива: cy.get('a:first-child')
    cy.get('a')
      .first()
      .should('exist')
      .and('be.visible');
    
    // Крок 5: Знаходимо посилання з текстом "Form Authentication"
    // Використовуємо cy.contains() для пошуку за текстом
    cy.contains('a', 'Form Authentication')
      .should('exist')
      .and('be.visible')
      // Крок 6: Клікаємо на посилання "Form Authentication"
      .click();
    
    // Крок 7: Перевіряємо, що URL містить "/login"
    cy.url()
      .should('include', '/login');
    
    // Крок 8: Знаходимо форму на новій сторінці за допомогою CSS селектора
    // CSS селектор: form - знаходить форму
    cy.get('form')
      .should('exist')
      .and('be.visible');
    
    // Крок 9: Перевіряємо, що форма містить принаймні 2 поля введення
    // CSS селектор: form input - знаходить всі input всередині form
    cy.get('form input')
      .should('have.length.at.least', 2);
    
    // Додаткова перевірка: перевіряємо наявність кнопки submit
    cy.get('form button[type="submit"]')
      .should('exist')
      .and('be.visible');
  });
});

/**
 * Пояснення рішення:
 * 
 * 1. cy.get('a') - знаходить всі посилання
 * 2. .should('have.length.greaterThan', 0) - перевіряє кількість
 * 3. .first() - бере перший елемент зі знайдених
 * 4. cy.contains('a', 'Form Authentication') - знаходить посилання за текстом
 * 5. cy.get('form input') - знаходить всі input всередині form
 * 6. .should('have.length.at.least', 2) - перевіряє мінімальну кількість
 * 
 * Альтернативні підходи:
 * - Можна використати cy.get('a:first-child') замість .first()
 * - Можна використати cy.get('a').eq(0) для першого елемента
 * - Можна використати cy.get('form > input') для прямих дітей
 */

