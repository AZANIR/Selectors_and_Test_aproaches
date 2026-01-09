/**
 * Файл: docs/01-selectors/examples/comparison.cy.js
 * 
 * Цей файл демонструє порівняння XPath та CSS селекторів на практичних прикладах.
 * Показує різні способи вирішення однієї проблеми та їх переваги/недоліки.
 * 
 * Як запустити:
 * 1. Перейдіть в папку examples/test-frameworks/cypress
 * 2. Запустіть: npx cypress open
 * 3. Виберіть цей файл або скопіюйте код в новий тест
 */

describe('Порівняння XPath vs CSS селекторів', () => {
  
  beforeEach(() => {
    cy.visit('https://the-internet.herokuapp.com/login');
  });

  describe('Приклад 1: Пошук поля введення username', () => {
    
    it('CSS підхід - простий та швидкий', () => {
      // CSS селектор: input[type="text"]
      // Переваги: простий, швидкий, зрозумілий
      // Недоліки: залежить від структури HTML
      
      const startTime = Date.now();
      
      cy.get('input[type="text"]')   // CSS селектор - простий та зрозумілий
        .should('exist')             // Перевіряємо існування
        .and('be.visible')           // Перевіряємо видимість
        .then(() => {
          const duration = Date.now() - startTime;
          cy.log(`CSS селектор виконався за ${duration}ms`);
        });
    });

    it('XPath підхід - гнучкий та потужний', () => {
      // XPath еквівалент: //input[@type='text']
      // Переваги: гнучкий, підтримує складні умови
      // Недоліки: складніший синтаксис, може бути повільніше
      
      // Примітка: Cypress не підтримує XPath нативно
      // Для XPath потрібен плагін cypress-xpath
      // Показуємо альтернативу через CSS
      
      cy.get('input[type="text"]')   // Використовуємо CSS як альтернативу
        .should('exist')
        .and('be.visible');
    });
  });

  describe('Приклад 2: Пошук елемента за текстом', () => {
    
    it('CSS підхід - обмежений, але достатній', () => {
      // CSS не підтримує пошук за текстом напряму
      // Використовуємо cy.contains() - вбудована функція Cypress
      
      cy.contains('button', 'Login') // Знаходимо кнопку з текстом "Login"
        .should('exist')             // Перевіряємо існування
        .and('be.visible');          // Перевіряємо видимість
    });

    it('XPath підхід - потужний для пошуку за текстом', () => {
      // XPath: //button[text()='Login']
      // Переваги: точний пошук за текстом, підтримка функцій (contains, starts-with)
      // Недоліки: потребує плагіну для Cypress
      
      // Альтернатива через Cypress
      cy.contains('button', 'Login') // Використовуємо contains як альтернативу XPath
        .should('exist')
        .and('be.visible');
    });
  });

  describe('Приклад 3: Пошук нащадків елемента', () => {
    
    it('CSS підхід - простий синтаксис', () => {
      // CSS: form input - знайти всі input всередині form
      // Переваги: простий синтаксис, швидкий
      
      cy.get('form input')           // CSS селектор для нащадків
        .should('exist')             // Перевіряємо існування
        .should('have.length.at.least', 2); // Перевіряємо кількість
    });

    it('XPath підхід - гнучкі осьові відносини', () => {
      // XPath: //form//input - знайти всі input всередині form
      // XPath: //form/input - знайти прямі діти input всередині form
      // Переваги: різниця між прямими дітьми та нащадками
      
      cy.get('form > input, form input') // CSS еквівалент для демонстрації
        .should('exist');
    });
  });

  describe('Приклад 4: Пошук за частковим збігом атрибута', () => {
    
    it('CSS підхід - оператори атрибутів', () => {
      // CSS: a[href*="login"] - знайти посилання, href яких містить "login"
      // Переваги: простий синтаксис, швидкий
      
      cy.get('a[href*="login"]')     // CSS селектор з оператором *
        .should('exist');             // Перевіряємо існування
    });

    it('XPath підхід - функція contains()', () => {
      // XPath: //a[contains(@href,'login')]
      // Переваги: більше функцій для роботи з атрибутами
      
      cy.get('a[href*="login"]')     // CSS еквівалент
        .should('exist');
    });
  });

  describe('Приклад 5: Пошук за позицією елемента', () => {
    
    it('CSS підхід - псевдокласи', () => {
      // CSS: ul li:first-child - перший елемент списку
      // CSS: ul li:nth-child(2) - другий елемент
      // Переваги: простий синтаксис
      
      cy.visit('https://the-internet.herokuapp.com/');
      cy.get('ul li:first-child')    // CSS псевдоклас
        .should('exist');             // Перевіряємо існування
    });

    it('XPath підхід - індекси та функції', () => {
      // XPath: //ul/li[1] - перший елемент
      // XPath: //ul/li[last()] - останній елемент
      // Переваги: більше функцій (last(), position())
      
      cy.visit('https://the-internet.herokuapp.com/');
      cy.get('ul li:first-child')    // CSS еквівалент
        .should('exist');
    });
  });
});

describe('Практичні рекомендації: Коли що використовувати', () => {
  
  it('Рекомендація 1: Використовуйте CSS для простих селекторів', () => {
    // ✅ CSS краще для:
    // - Пошуку за ID: #myId
    // - Пошуку за класом: .myClass
    // - Пошуку за атрибутом: [type="text"]
    // - Простих нащадків: div p
    
    cy.visit('https://the-internet.herokuapp.com/login');
    
    // Приклад: простий CSS селектор
    cy.get('input[type="text"]')     // CSS - простий та швидкий
      .should('exist');
  });

  it('Рекомендація 2: Використовуйте XPath для складних умов', () => {
    // ✅ XPath краще для:
    // - Пошуку за текстом: //button[text()='Login']
    // - Навігації по відносних позиціях: parent, sibling
    // - Складних логічних умов: AND, OR, NOT
    // - Функцій: contains(), starts-with(), ends-with()
    
    cy.visit('https://the-internet.herokuapp.com/login');
    
    // Приклад: пошук за текстом (XPath логіка через Cypress)
    cy.contains('button', 'Login')   // Альтернатива XPath text()
      .should('exist');
  });

  it('Рекомендація 3: Уникайте абсолютних шляхів', () => {
    // ❌ Погано: /html/body/div[1]/div[2]/input
    // ✅ Добре: input[type="text"] або //input[@type='text']
    
    cy.visit('https://the-internet.herokuapp.com/login');
    
    // Поганий підхід (не робимо так)
    // cy.get('/html/body/div[1]/div[2]/input') // Абсолютний шлях - нестабільний
    
    // Хороший підхід
    cy.get('input[type="text"]')     // Відносний селектор - стабільний
      .should('exist');
  });

  it('Рекомендація 4: Пріоритет селекторів', () => {
    // Пріоритет (від найкращого до найгіршого):
    // 1. ID: #myId (найстабільніший)
    // 2. Клас: .myClass
    // 3. Атрибут: [data-testid="myElement"]
    // 4. Тег: input
    // 5. Комбінований: div.container input[type="text"]
    
    cy.visit('https://the-internet.herokuapp.com/login');
    
    // Найкращий варіант (якщо є)
    // cy.get('#username') // ID - найстабільніший
    
    // Хороший варіант
    cy.get('input[type="text"]')     // Атрибут - стабільний
      .should('exist');
  });
});

/**
 * Підсумок порівняння:
 * 
 * CSS селектори:
 * ✅ Простіший синтаксис
 * ✅ Зазвичай швидші
 * ✅ Зрозумілі для веб-розробників
 * ❌ Обмежена підтримка пошуку за текстом
 * ❌ Менше функцій для складних умов
 * 
 * XPath селектори:
 * ✅ Потужні функції (text(), contains(), etc.)
 * ✅ Гнучкі осьові відносини (parent, sibling)
 * ✅ Підтримка складних логічних умов
 * ❌ Складніший синтаксис
 * ❌ Може бути повільніше
 * ❌ Потребує плагіну для Cypress
 * 
 * Рекомендація: Використовуйте CSS для простих випадків, XPath - для складних.
 */

