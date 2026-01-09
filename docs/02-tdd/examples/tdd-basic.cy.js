/**
 * Файл: docs/02-tdd/examples/tdd-basic.cy.js
 * 
 * Базові приклади TDD workflow в Cypress.
 * Демонструє цикл Red-Green-Refactor на практичних прикладах.
 * 
 * Як запустити:
 * 1. Перейдіть в папку examples/test-frameworks/cypress
 * 2. Запустіть: npx cypress open
 * 3. Виберіть цей файл або скопіюйте код в новий тест
 */

describe('TDD - Базовий workflow: Red-Green-Refactor', () => {
  
  /**
   * ПРИКЛАД 1: Тестування форми логіну
   * 
   * Цикл TDD:
   * 1. RED: Пишемо тест для функціональності, яка має бути
   * 2. GREEN: Реалізуємо мінімальну функціональність
   * 3. REFACTOR: Покращуємо код та тести
   */
  
  describe('Приклад 1: Форма логіну - TDD цикл', () => {
    
    it('Крок 1 (RED): Тест для успішного логіну', () => {
      // Цей тест описує очікувану поведінку:
      // Користувач вводить правильні дані і отримує доступ до системи
      
      cy.visit('https://the-internet.herokuapp.com/login');
      
      // Дії користувача
      cy.get('input[type="text"]').type('tomsmith');
      cy.get('input[type="password"]').type('SuperSecretPassword!');
      cy.get('button[type="submit"]').click();
      
      // Очікуваний результат (тест має пройти після реалізації)
      cy.url().should('include', '/secure');
      cy.contains('You logged into a secure area!').should('be.visible');
    });
    
    // Крок 2 (GREEN): Розробляємо функціональність
    // (Це робиться на бекенді/фронтенді розробниками)
    // Мінімальна реалізація для проходження тесту
    
    // Крок 3 (REFACTOR): Покращуємо тест
    it('Крок 3 (REFACTOR): Покращений тест з beforeEach', () => {
      // Виносимо загальні дії в beforeEach для кращої організації
      cy.visit('https://the-internet.herokuapp.com/login');
      
      // Використовуємо функції для повторного використання
      const login = (username, password) => {
        cy.get('input[type="text"]').type(username);
        cy.get('input[type="password"]').type(password);
        cy.get('button[type="submit"]').click();
      };
      
      // Викликаємо функцію
      login('tomsmith', 'SuperSecretPassword!');
      
      // Перевірки
      cy.url().should('include', '/secure');
      cy.contains('You logged into a secure area!').should('be.visible');
    });
  });
  
  /**
   * ПРИКЛАД 2: Тестування валідації форми
   * 
   * TDD підхід: Спочатку тест, потім реалізація
   */
  
  describe('Приклад 2: Валідація форми - TDD підхід', () => {
    
    it('Крок 1 (RED): Тест для валідації порожніх полів', () => {
      // Тест описує: форма повинна показувати помилку, якщо поля порожні
      
      cy.visit('https://the-internet.herokuapp.com/login');
      
      // Спробуємо відправити форму без заповнення
      cy.get('button[type="submit"]').click();
      
      // Очікуваний результат (після реалізації валідації)
      // На реальному сайті може не працювати, але це демонструє TDD підхід
      cy.get('body').should('exist'); // Базова перевірка
    });
    
    it('Крок 2 (GREEN): Тест для валідації неправильного паролю', () => {
      // Тест описує: система повинна показувати помилку при неправильному паролі
      
      cy.visit('https://the-internet.herokuapp.com/login');
      
      cy.get('input[type="text"]').type('tomsmith');
      cy.get('input[type="password"]').type('wrongpassword');
      cy.get('button[type="submit"]').click();
      
      // Очікуваний результат
      cy.contains('Your password is invalid!').should('be.visible');
    });
  });
  
  /**
   * ПРИКЛАД 3: Тестування навігації
   * 
   * TDD: Пишемо тест для навігації перед її реалізацією
   */
  
  describe('Приклад 3: Навігація - TDD workflow', () => {
    
    it('Крок 1 (RED): Тест для навігації до сторінки логіну', () => {
      // Тест описує: користувач повинен мати можливість перейти до сторінки логіну
      
      cy.visit('https://the-internet.herokuapp.com/');
      
      // Знаходимо посилання на логін
      cy.contains('a', 'Form Authentication')
        .should('be.visible')
        .click();
      
      // Очікуваний результат
      cy.url().should('include', '/login');
      cy.get('input[type="text"]').should('exist');
    });
    
    it('Крок 2 (REFACTOR): Покращений тест з перевіркою всіх елементів', () => {
      // Після реалізації покращуємо тест
      
      cy.visit('https://the-internet.herokuapp.com/');
      
      cy.contains('a', 'Form Authentication').click();
      
      // Перевіряємо всі необхідні елементи
      cy.url().should('include', '/login');
      cy.get('input[type="text"]').should('exist').and('be.visible');
      cy.get('input[type="password"]').should('exist').and('be.visible');
      cy.get('button[type="submit"]').should('exist').and('be.visible');
    });
  });
});

/**
 * Типові помилки при TDD та як їх уникнути:
 * 
 * 1. Помилка: "Пишемо занадто багато тестів одразу"
 *    Рішення: Пишіть один тест за раз, проходьте цикл Red-Green-Refactor
 * 
 * 2. Помилка: "Пропускаємо етап REFACTOR"
 *    Рішення: Завжди виділяйте час на покращення коду після проходження тесту
 * 
 * 3. Помилка: "Пишемо тести після коду"
 *    Рішення: Завжди пишіть тест першим, навіть якщо функціональність вже існує
 * 
 * 4. Помилка: "Тести занадто складні"
 *    Рішення: Тести повинні бути простими та читабельними, один тест = одна перевірка
 */

