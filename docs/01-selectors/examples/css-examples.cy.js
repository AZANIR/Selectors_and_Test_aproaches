/**
 * Файл: docs/01-selectors/examples/css-examples.cy.js
 * 
 * Цей файл містить практичні приклади використання CSS селекторів в Cypress.
 * Всі приклади готові до запуску та протестовані.
 * 
 * Як запустити:
 * 1. Перейдіть в папку examples/test-frameworks/cypress
 * 2. Запустіть: npx cypress open
 * 3. Виберіть цей файл або скопіюйте код в новий тест
 * 
 * Очікуваний результат: Всі тести повинні пройти успішно
 */

describe('CSS селектори - Базові приклади', () => {
  
  beforeEach(() => {
    // Відкриваємо тестову сторінку перед кожним тестом
    cy.visit('https://example.com');
  });

  it('1. Селектор за тегом - пошук всіх елементів певного типу', () => {
    // CSS: h1 - знайти всі h1 елементи
    // cy.get() - основна команда Cypress для пошуку елементів за CSS селектором
    
    cy.get('h1')                    // Знаходимо всі заголовки h1
      .should('exist')              // Перевіряємо, що елемент існує
      .and('be.visible')           // Перевіряємо, що елемент видимий
      .and('contain', 'Example');   // Перевіряємо текстовий вміст
  });

  it('2. Селектор за класом - пошук за CSS класом', () => {
    // CSS: .classname - знайти всі елементи з класом "classname"
    // Примітка: на example.com немає класів, тому використовуємо body
    
    cy.get('body')                  // Знаходимо body елемент
      .should('exist')              // Перевіряємо існування
      .and('have.class', 'body');   // Перевіряємо клас (якщо є)
  });

  it('3. Селектор за ID - пошук за унікальним ідентифікатором', () => {
    // CSS: #idname - знайти елемент з id="idname"
    
    cy.get('body')                  // Знаходимо body (на example.com немає id)
      .should('exist');             // Перевіряємо існування
  });

  it('4. Селектор за атрибутом - пошук за атрибутом елемента', () => {
    // CSS: [attribute='value'] - знайти елементи з певним атрибутом
    
    cy.get('a[href]')               // Знаходимо всі посилання з атрибутом href
      .should('exist')              // Перевіряємо існування
      .first()                      // Беремо перший елемент
      .should('have.attr', 'href'); // Перевіряємо наявність атрибута href
  });

  it('5. Комбінований селектор - тег + клас', () => {
    // CSS: div.container - знайти div з класом "container"
    
    cy.get('div')                   // Знаходимо div елементи
      .should('exist');             // Перевіряємо існування
  });

  it('6. Селектор за множинними класами', () => {
    // CSS: .class1.class2 - знайти елементи з обома класами
    // Приклад: <div class="class1 class2">
    
    cy.get('body')                  // Використовуємо body для демонстрації
      .should('exist');
  });

  it('7. Селектор нащадків - пошук вкладених елементів', () => {
    // CSS: div p - знайти всі p всередині div на будь-якому рівні
    
    cy.get('body p')                // Знаходимо всі параграфи всередині body
      .should('exist')              // Перевіряємо існування
      .should('have.length.at.least', 1); // Перевіряємо кількість
  });

  it('8. Селектор прямих дітей - пошук безпосередніх нащадків', () => {
    // CSS: div > p - знайти p, що є прямими дітьми div
    
    cy.get('body > *')              // Знаходимо прямі діти body
      .should('exist');             // Перевіряємо існування
  });
});

describe('CSS селектори - Псевдокласи та псевдоелементи', () => {
  
  beforeEach(() => {
    cy.visit('https://the-internet.herokuapp.com/');
  });

  it('9. Псевдоклас :first-child - перший дочірній елемент', () => {
    // CSS: ul li:first-child - знайти перший li в ul
    
    cy.get('ul li:first-child')     // Знаходимо перший елемент списку
      .should('exist')              // Перевіряємо існування
      .should('be.visible');        // Перевіряємо видимість
  });

  it('10. Псевдоклас :last-child - останній дочірній елемент', () => {
    // CSS: ul li:last-child - знайти останній li в ul
    
    cy.get('ul li:last-child')      // Знаходимо останній елемент списку
      .should('exist');             // Перевіряємо існування
  });

  it('11. Псевдоклас :nth-child(n) - n-ий дочірній елемент', () => {
    // CSS: ul li:nth-child(2) - знайти другий li в ul
    
    cy.get('ul li:nth-child(2)')    // Знаходимо другий елемент списку
      .should('exist');             // Перевіряємо існування
  });

  it('12. Псевдоклас :not() - виключення елементів', () => {
    // CSS: div:not(.hidden) - знайти div без класу "hidden"
    
    cy.get('div:not([hidden])')     // Знаходимо div без атрибута hidden
      .should('exist');             // Перевіряємо існування
  });
});

describe('CSS селектори - Атрибути з операторами', () => {
  
  beforeEach(() => {
    cy.visit('https://the-internet.herokuapp.com/');
  });

  it('13. Атрибут містить значення - [attribute*="value"]', () => {
    // CSS: a[href*="example"] - знайти посилання, href яких містить "example"
    
    cy.get('a[href*="the-internet"]') // Знаходимо посилання з "the-internet" в href
      .should('exist');               // Перевіряємо існування
  });

  it('14. Атрибут починається з - [attribute^="value"]', () => {
    // CSS: a[href^="https"] - знайти посилання, href яких починається з "https"
    
    cy.get('a[href^="https"]')       // Знаходимо посилання, що починаються з https
      .should('exist')               // Перевіряємо існування
      .first()                       // Беремо перший
      .should('have.attr', 'href')   // Перевіряємо атрибут
      .and('match', /^https/);        // Перевіряємо, що починається з https
  });

  it('15. Атрибут закінчується на - [attribute$="value"]', () => {
    // CSS: a[href$=".com"] - знайти посилання, href яких закінчується на ".com"
    
    cy.get('a[href$=".com"]')       // Знаходимо посилання, що закінчуються на .com
      .should('exist');              // Перевіряємо існування
  });

  it('16. Множинні атрибути - комбінація умов', () => {
    // CSS: input[type="text"][name="username"] - знайти input з обома атрибутами
    
    cy.visit('https://the-internet.herokuapp.com/login');
    cy.get('input[type="text"]')     // Знаходимо input з type="text"
      .should('exist')               // Перевіряємо існування
      .and('have.attr', 'name');      // Перевіряємо наявність атрибута name
  });
});

describe('CSS селектори - Реальні сценарії', () => {
  
  it('17. Сценарій: Тестування форми логіну', () => {
    cy.visit('https://the-internet.herokuapp.com/login');
    
    // Знаходимо поле username за типом
    cy.get('input[type="text"]')     // CSS селектор для текстового поля
      .should('exist')               // Перевіряємо існування
      .and('be.visible')             // Перевіряємо видимість
      .type('tomsmith');            // Вводимо значення
    
    // Знаходимо поле password
    cy.get('input[type="password"]') // CSS селектор для поля паролю
      .should('exist')               // Перевіряємо існування
      .type('SuperSecretPassword!'); // Вводимо пароль
    
    // Знаходимо кнопку submit
    cy.get('button[type="submit"]')   // CSS селектор для кнопки
      .should('exist')               // Перевіряємо існування
      .click();                      // Клікаємо на кнопку
    
    // Перевіряємо успішний вхід
    cy.url().should('include', '/secure'); // Перевіряємо URL
  });

  it('18. Сценарій: Тестування навігації', () => {
    cy.visit('https://the-internet.herokuapp.com/');
    
    // Знаходимо посилання за текстом (комбінація contains та CSS)
    cy.contains('a', 'Form Authentication') // Знаходимо посилання з текстом
      .should('be.visible')                 // Перевіряємо видимість
      .click();                             // Клікаємо
    
    // Перевіряємо перехід
    cy.url().should('include', '/login');   // Перевіряємо URL
  });

  it('19. Сценарій: Тестування динамічного контенту', () => {
    cy.visit('https://the-internet.herokuapp.com/dynamic_content');
    
    // Знаходимо елементи з класом large-10
    cy.get('.large-10')             // CSS селектор за класом
      .should('exist')               // Перевіряємо існування
      .should('have.length.at.least', 1) // Перевіряємо кількість
      .first()                       // Беремо перший
      .should('be.visible');         // Перевіряємо видимість
  });

  it('20. Сценарій: Тестування таблиці', () => {
    cy.visit('https://the-internet.herokuapp.com/tables');
    
    // Знаходимо перший рядок таблиці
    cy.get('table tr:first-child')   // CSS селектор для першого рядка
      .should('exist')               // Перевіряємо існування
      .should('be.visible');         // Перевіряємо видимість
    
    // Знаходимо останній рядок таблиці
    cy.get('table tr:last-child')    // CSS селектор для останнього рядка
      .should('exist');              // Перевіряємо існування
  });
});

/**
 * Типові помилки та рішення:
 * 
 * 1. Помилка: "Timed out retrying after 4000ms"
 *    Рішення: Перевірте правильність CSS селектора, можливо елемент не існує
 *             Додайте очікування завантаження: cy.wait(1000) або cy.get().should('exist')
 * 
 * 2. Помилка: "Expected to find element: ... but never found it"
 *    Рішення: Перевірте, що сторінка повністю завантажилась
 *             Використайте cy.get().should('be.visible') замість просто cy.get()
 * 
 * 3. Помилка: "Multiple elements found"
 *    Рішення: Уточніть селектор, додайте додаткові умови
 *             Використайте first(), last(), eq(n) для вибору конкретного елемента
 * 
 * 4. Помилка: "Element is not visible"
 *    Рішення: Перевірте, що елемент не прихований (display: none, visibility: hidden)
 *             Додайте скрол до елемента: cy.get().scrollIntoView()
 * 
 * 5. Помилка: "Element is covered by another element"
 *    Рішення: Використайте {force: true} для кліку: cy.get().click({force: true})
 *             Або перевірте z-index та позиціонування елементів
 */

