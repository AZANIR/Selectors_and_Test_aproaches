/**
 * Тести для сторінки Buttons з використанням Page Object Model
 * 
 * Як запустити:
 * npx cypress open
 * або
 * npm run test:pom
 */

const ButtonsPage = require('../../support/pages/ButtonsPage');

describe('Buttons Page - POM тести', () => {
  
  beforeEach(() => {
    // Відкриваємо сторінку перед кожним тестом
    ButtonsPage.visit();
  });

  it('1. Тест подвійного кліку на кнопці', () => {
    // Дії: Виконуємо подвійний клік
    ButtonsPage.doubleClickButton();

    // Перевірки: Перевіряємо повідомлення
    ButtonsPage.verifyDoubleClickMessage('You have done a double click');
  });

  it('2. Тест правого кліку на кнопці', () => {
    // Дії: Виконуємо правий клік
    ButtonsPage.rightClickButton();

    // Перевірки: Перевіряємо повідомлення
    ButtonsPage.verifyRightClickMessage('You have done a right click');
  });

  it('3. Тест звичайного кліку на кнопці', () => {
    // Дії: Виконуємо звичайний клік
    // На demoqa.com кнопка "Click Me" - це третя кнопка з класом btn-primary
    cy.get('div.mt-4 button.btn-primary').eq(2).click();

    // Перевірки: Перевіряємо повідомлення
    cy.get('#dynamicClickMessage')
      .should('be.visible')
      .and('contain', 'You have done a dynamic click');
  });

  it('4. Тест всіх типів кліків на одній сторінці', () => {
    // Дії: Виконуємо всі типи кліків
    ButtonsPage.doubleClickButton();
    ButtonsPage.rightClickButton();
    // Використовуємо альтернативний спосіб для кнопки "Click Me"
    cy.get('div.mt-4 button.btn-primary').eq(2).click();

    // Перевірки: Перевіряємо всі повідомлення
    ButtonsPage.verifyDoubleClickMessage('You have done a double click');
    ButtonsPage.verifyRightClickMessage('You have done a right click');
    cy.get('#dynamicClickMessage')
      .should('be.visible')
      .and('contain', 'You have done a dynamic click');
  });
});

