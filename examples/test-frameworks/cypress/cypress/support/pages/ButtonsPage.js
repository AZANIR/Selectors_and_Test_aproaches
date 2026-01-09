/**
 * ButtonsPage - Page Object для сторінки Buttons на demoqa.com
 * URL: https://demoqa.com/buttons
 */
const BasePageClass = require('./BasePage').default;

class ButtonsPage extends BasePageClass {
  // Селектори елементів сторінки
  selectors = {
    doubleClickButton: '#doubleClickBtn',
    rightClickButton: '#rightClickBtn',
    clickButton: 'button.btn-primary', // Селектор для кнопки "Click Me"
    doubleClickMessage: '#doubleClickMessage',
    rightClickMessage: '#rightClickMessage',
    dynamicClickMessage: '#dynamicClickMessage'
  };

  /**
   * Відкриває сторінку Buttons
   */
  visit() {
    super.visit('/buttons');
  }

  /**
   * Виконує подвійний клік на кнопці
   */
  doubleClickButton() {
    cy.get(this.selectors.doubleClickButton).dblclick();
  }

  /**
   * Виконує правий клік на кнопці
   */
  rightClickButton() {
    cy.get(this.selectors.rightClickButton).rightclick();
  }

  /**
   * Виконує звичайний клік на кнопці
   */
  clickButton() {
    // Знаходимо кнопку "Click Me" - використовуємо більш специфічний селектор
    // На demoqa.com кнопка має клас btn-primary та текст "Click Me"
    cy.get('button.btn-primary').filter(':contains("Click Me")').first().click();
  }

  /**
   * Перевіряє повідомлення після подвійного кліку
   * @param {string} expectedMessage - очікуване повідомлення
   */
  verifyDoubleClickMessage(expectedMessage) {
    cy.get(this.selectors.doubleClickMessage)
      .should('be.visible')
      .and('contain', expectedMessage);
  }

  /**
   * Перевіряє повідомлення після правого кліку
   * @param {string} expectedMessage - очікуване повідомлення
   */
  verifyRightClickMessage(expectedMessage) {
    cy.get(this.selectors.rightClickMessage)
      .should('be.visible')
      .and('contain', expectedMessage);
  }

  /**
   * Перевіряє повідомлення після звичайного кліку
   * @param {string} expectedMessage - очікуване повідомлення
   */
  verifyClickMessage(expectedMessage) {
    cy.get(this.selectors.dynamicClickMessage)
      .should('be.visible')
      .and('contain', expectedMessage);
  }
}

module.exports = new ButtonsPage();

