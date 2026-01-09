/**
 * Тести для сторінки Text Box з використанням Page Object Model
 * 
 * Як запустити:
 * npx cypress open
 * або
 * npm run test:pom
 */

const TextBoxPage = require('../../support/pages/TextBoxPage');

describe('Text Box Page - POM тести', () => {
  
  beforeEach(() => {
    // Відкриваємо сторінку перед кожним тестом
    TextBoxPage.visit();
  });

  it('1. Повне заповнення форми Text Box', () => {
    // Підготовка даних
    const formData = {
      fullName: 'John Doe',
      email: 'john.doe@example.com',
      currentAddress: '123 Main Street, City, Country',
      permanentAddress: '456 Second Street, City, Country'
    };

    // Дії: Заповнюємо форму
    TextBoxPage.fillForm(formData);
    TextBoxPage.clickSubmit();

    // Перевірки: Перевіряємо виведені дані
    TextBoxPage.verifyOutput(formData);
  });

  it('2. Заповнення тільки обов\'язкових полів', () => {
    // Підготовка даних (тільки ім'я та email)
    const formData = {
      fullName: 'Jane Smith',
      email: 'jane.smith@example.com'
    };

    // Дії
    TextBoxPage.fillFullName(formData.fullName);
    TextBoxPage.fillEmail(formData.email);
    TextBoxPage.clickSubmit();

    // Перевірки
    TextBoxPage.verifyOutput(formData);
  });

  it('3. Перевірка валідації email поля', () => {
    // Підготовка: невалідний email
    const invalidEmail = 'invalid-email';

    // Дії: Заповнюємо форму з невалідним email
    TextBoxPage.fillFullName('Test User');
    TextBoxPage.fillEmail(invalidEmail);
    TextBoxPage.clickSubmit();

    // Перевірки: Email поле має мати клас помилки
    cy.get(TextBoxPage.selectors.emailInput)
      .should('have.class', 'field-error');
  });

  it('4. Перевірка очищення форми', () => {
    // Дії: Заповнюємо форму
    TextBoxPage.fillFullName('Test User');
    TextBoxPage.fillEmail('test@example.com');
    
    // Перевірки: Поля заповнені
    cy.get(TextBoxPage.selectors.fullNameInput).should('have.value', 'Test User');
    cy.get(TextBoxPage.selectors.emailInput).should('have.value', 'test@example.com');
    
    // Дії: Очищаємо поля
    cy.get(TextBoxPage.selectors.fullNameInput).clear();
    cy.get(TextBoxPage.selectors.emailInput).clear();
    
    // Перевірки: Поля порожні
    cy.get(TextBoxPage.selectors.fullNameInput).should('have.value', '');
    cy.get(TextBoxPage.selectors.emailInput).should('have.value', '');
  });
});

