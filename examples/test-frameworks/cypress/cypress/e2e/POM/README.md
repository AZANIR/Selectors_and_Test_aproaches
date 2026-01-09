# Page Object Model (POM) - Приклади тестів

Ця папка містить приклади тестів, реалізованих з використанням паттерну **Page Object Model (POM)**.

## Структура

```
POM/
├── text-box-test.cy.js      # Тести для сторінки Text Box
├── buttons-test.cy.js       # Тести для сторінки Buttons
└── README.md                # Цей файл
```

## Page Objects

Page Objects знаходяться в `cypress/support/pages/`:

- **BasePage.js** - базовий клас з загальними методами
- **TextBoxPage.js** - Page Object для сторінки Text Box
- **ButtonsPage.js** - Page Object для сторінки Buttons

## Як запустити тести

### Всі POM тести:
```bash
npm run test:pom
```

### Конкретний тест:
```bash
npx cypress run --spec "cypress/e2e/POM/text-box-test.cy.js"
```

### Відкрити Cypress Test Runner:
```bash
npx cypress open
```

## Результати тестів

✅ **text-box-test.cy.js**: 4 тести - всі пройшли
✅ **buttons-test.cy.js**: 4 тести - всі пройшли

**Всього**: 8 тестів, всі успішні

## Переваги POM підходу

1. **Повторне використання** - один Page Object для багатьох тестів
2. **Підтримуваність** - зміни в одному місці
3. **Читабельність** - тести стають більш зрозумілими
4. **Інкапсуляція** - деталі реалізації приховані

## Приклад використання

```javascript
const TextBoxPage = require('../../support/pages/TextBoxPage');

describe('Text Box tests', () => {
  it('should fill form', () => {
    TextBoxPage.visit();
    TextBoxPage.fillFullName('John Doe');
    TextBoxPage.fillEmail('john@example.com');
    TextBoxPage.clickSubmit();
    TextBoxPage.verifyOutput({ fullName: 'John Doe' });
  });
});
```

