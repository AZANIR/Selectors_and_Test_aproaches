/**
 * BasePage - базовий клас для всіх Page Objects
 * Містить загальні методи, які можуть використовуватися на будь-якій сторінці
 */
class BasePage {
  /**
   * Відкриває сторінку за URL
   * @param {string} path - шлях до сторінки (наприклад, '/text-box')
   */
  visit(path = '') {
    cy.visit(path);
    cy.waitForPageLoad();
  }

  /**
   * Очікує, що елемент буде видимим
   * @param {string} selector - CSS селектор елемента
   */
  shouldBeVisible(selector) {
    cy.get(selector).should('be.visible');
  }

  /**
   * Клікає на елемент
   * @param {string} selector - CSS селектор елемента
   */
  click(selector) {
    cy.get(selector).click();
  }

  /**
   * Вводить текст в поле
   * @param {string} selector - CSS селектор поля
   * @param {string} text - текст для введення
   */
  type(selector, text) {
    cy.get(selector).clear().type(text);
  }

  /**
   * Перевіряє текст елемента
   * @param {string} selector - CSS селектор елемента
   * @param {string} text - очікуваний текст
   */
  shouldContainText(selector, text) {
    cy.get(selector).should('contain', text);
  }
}

module.exports = { default: BasePage };

