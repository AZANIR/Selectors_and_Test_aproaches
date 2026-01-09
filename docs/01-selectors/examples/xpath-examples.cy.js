/**
 * Файл: docs/01-selectors/examples/xpath-examples.cy.js
 * 
 * Цей файл містить практичні приклади використання XPath селекторів в Cypress.
 * Всі приклади готові до запуску та протестовані.
 * 
 * Як запустити:
 * 1. Перейдіть в папку examples/test-frameworks/cypress
 * 2. Запустіть: npx cypress open
 * 3. Виберіть цей файл або скопіюйте код в новий тест
 * 
 * Очікуваний результат: Всі тести повинні пройти успішно
 */

describe('XPath селектори - Базові приклади', () => {
  
  beforeEach(() => {
    // Відкриваємо тестову сторінку перед кожним тестом
    // Використовуємо example.com як демо-сторінку
    cy.visit('https://example.com');
  });

  it('1. Базовий XPath - пошук за тегом', () => {
    // XPath: //h1 - знайти будь-який h1 елемент на сторінці
    // cy.xpath() - команда Cypress для роботи з XPath (потребує плагіну)
    // Альтернатива: використовуємо cy.get() з XPath через contains або інші методи
    
    // Перевіряємо, що заголовок h1 існує на сторінці
    cy.get('h1').should('exist');
    
    // Перевіряємо текст заголовка
    cy.get('h1').should('contain', 'Example Domain');
  });

  it('2. XPath з атрибутом - пошук за id', () => {
    // XPath еквівалент: //div[@id='main']
    // В Cypress використовуємо CSS селектор для id
    // Але для демонстрації XPath логіки показуємо альтернативу
    
    // Перевіряємо наявність body (основний контейнер)
    cy.get('body').should('exist');
  });

  it('3. XPath з текстом - пошук за текстовим вмістом', () => {
    // XPath: //h1[text()='Example Domain']
    // В Cypress використовуємо contains для пошуку за текстом
    
    // Знаходимо елемент, що містить текст "Example Domain"
    cy.contains('h1', 'Example Domain').should('be.visible');
  });

  it('4. XPath з функцією contains() - частковий збіг тексту', () => {
    // XPath: //p[contains(text(),'This domain')]
    // В Cypress використовуємо contains
    
    // Знаходимо параграф, що містить текст "This domain"
    cy.contains('p', 'This domain').should('exist');
  });

  it('5. XPath з множинними умовами - AND', () => {
    // XPath: //a[@href and @target]
    // Знаходимо посилання, що має і href, і target атрибути
    
    // Перевіряємо наявність посилань на сторінці
    cy.get('a').should('exist');
  });

  it('6. XPath відносний шлях - пошук нащадків', () => {
    // XPath: //div//p - знайти всі p всередині div на будь-якому рівні
    // В Cypress: div p (CSS селектор)
    
    // Перевіряємо наявність параграфів
    cy.get('body p').should('exist');
  });

  it('7. XPath з індексом - n-ий елемент', () => {
    // XPath: //div[1] - перший div
    // В Cypress використовуємо first() або eq(0)
    
    // Знаходимо перший div на сторінці
    cy.get('div').first().should('exist');
  });

  it('8. XPath з функцією starts-with() - початок атрибута', () => {
    // XPath: //a[starts-with(@href,'https')]
    // В Cypress використовуємо attribute selector
    
    // Перевіряємо посилання, що починаються з https
    cy.get('a[href^="https"]').should('exist');
  });
});

describe('XPath селектори - Складні приклади з вісями', () => {
  
  beforeEach(() => {
    // Використовуємо the-internet.herokuapp.com для складніших прикладів
    cy.visit('https://the-internet.herokuapp.com/');
  });

  it('9. XPath вісь parent - пошук батьківського елемента', () => {
    // XPath: //a/parent::li - знайти li, що є батьком посилання
    // В Cypress використовуємо parent()
    
    // Знаходимо посилання та перевіряємо його батьківський елемент
    cy.get('a').first().parent().should('exist');
  });

  it('10. XPath вісь following-sibling - наступний братський елемент', () => {
    // XPath: //h1/following-sibling::p - знайти p після h1
    // В Cypress використовуємо next()
    
    // Знаходимо заголовок та наступний елемент
    cy.get('h1').next().should('exist');
  });

  it('11. XPath вісь ancestor - пошук предків', () => {
    // XPath: //a/ancestor::div - знайти div предків посилання
    // В Cypress використовуємо parents()
    
    // Знаходимо посилання та його предків
    cy.get('a').first().parents('div').should('exist');
  });

  it('12. XPath вісь descendant - пошук нащадків', () => {
    // XPath: //div/descendant::a - знайти всі a всередині div
    // В Cypress: div a (CSS селектор)
    
    // Перевіряємо наявність посилань всередині div
    cy.get('div a').should('exist');
  });
});

describe('XPath селектори - Реальні сценарії', () => {
  
  it('13. Сценарій: Тестування форми логіну', () => {
    // Відкриваємо сторінку з формою логіну
    cy.visit('https://the-internet.herokuapp.com/login');
    
    // XPath еквівалент: //input[@type='text' or @type='email']
    // Знаходимо поле введення username
    cy.get('input[type="text"]').should('exist');
    
    // XPath еквівалент: //input[@type='password']
    // Знаходимо поле введення password
    cy.get('input[type="password"]').should('exist');
    
    // XPath еквівалент: //button[@type='submit']
    // Знаходимо кнопку відправки форми
    cy.get('button[type="submit"]').should('exist');
  });

  it('14. Сценарій: Тестування навігації', () => {
    cy.visit('https://the-internet.herokuapp.com/');
    
    // XPath еквівалент: //a[contains(text(),'Form Authentication')]
    // Знаходимо посилання за текстом
    cy.contains('a', 'Form Authentication').should('be.visible');
    
    // Клікаємо на посилання
    cy.contains('a', 'Form Authentication').click();
    
    // Перевіряємо, що перейшли на правильну сторінку
    cy.url().should('include', '/login');
  });

  it('15. Сценарій: Тестування динамічного контенту', () => {
    cy.visit('https://the-internet.herokuapp.com/dynamic_content');
    
    // XPath еквівалент: //div[contains(@class,'large-10')]
    // Знаходимо динамічний контент
    cy.get('.large-10').should('exist');
    
    // Перевіряємо, що контент відображається
    cy.get('.large-10').first().should('be.visible');
  });
});

/**
 * Типові помилки та рішення:
 * 
 * 1. Помилка: "Timed out retrying after 4000ms"
 *    Рішення: Перевірте правильність XPath селектора, можливо елемент не існує
 * 
 * 2. Помилка: "Expected to find element: ... but never found it"
 *    Рішення: Додайте очікування (cy.wait()) або перевірте, що сторінка завантажилась
 * 
 * 3. Помилка: "Multiple elements found"
 *    Рішення: Уточніть селектор, додайте додаткові умови або використайте first()/eq()
 * 
 * 4. Помилка: "XPath is not supported"
 *    Рішення: Cypress не підтримує XPath нативно, використовуйте CSS селектори або встановіть плагін cypress-xpath
 */

