# Навчальний курс: Автоматизоване тестування з Cypress

Комплексний навчальний посібник для студентів курсу "Автомейшен тестери" без попередніх знань у тестуванні. Курс охоплює всі теми від базових селекторів до передових паттернів розробки тестів.

## 📚 Про курс

Цей репозиторій містить повний навчальний матеріал для вивчення автоматизованого тестування з використанням Cypress. Кожен модуль включає:

- ✅ Теоретичні пояснення простою мовою
- ✅ Практичні робочі приклади коду з детальними коментарями
- ✅ Порівняння різних підходів
- ✅ Реальні сценарії застосування
- ✅ Практичні вправи для закріплення матеріалів

## ⭐ Готові робочі приклади

Проект містить **повнофункціональні приклади** POM та BDD тестів для сайту [demoqa.com](https://demoqa.com/):

- **POM тести**: 8 тестів (text-box, buttons) - всі успішні ✅
- **BDD тести**: 9 сценаріїв (text-box, buttons) - всі успішні ✅

📖 **Детальна документація:** [examples/test-frameworks/cypress/README.md](./examples/test-frameworks/cypress/README.md)

## 📖 Зміст курсу

### Модуль 1: Селектори (XPATH та CSS)
**Фундамент автоматизованого тестування**

- Теоретичне пояснення XPath та CSS селекторів
- Практичні приклади використання
- Порівняння підходів: коли використовувати що
- Реальні сценарії: форми, навігація, таблиці

📁 [Документація](./docs/01-selectors/README.md) | [Приклади](./docs/01-selectors/examples/) | [Вправи](./docs/01-selectors/exercises/)

### Модуль 2: Test-Driven Development (TDD)
**Методологія розробки через тести**

- Цикл Red-Green-Refactor
- Написання тестів перед кодом
- Практичні приклади TDD workflow
- Порівняння з традиційним підходом

📁 [Документація](./docs/02-tdd/README.md) | [Приклади](./docs/02-tdd/examples/) | [Вправи](./docs/02-tdd/exercises/)

### Модуль 3: Data-Driven Testing (DDT)
**Тестування з різними наборами даних**

- Концепція DDT та її переваги
- Використання fixtures в Cypress
- Робота з JSON та CSV даними
- Параметризація тестів

📁 [Документація](./docs/03-ddt/README.md) | [Приклади](./docs/03-ddt/examples/) | [Вправи](./docs/03-ddt/exercises/)

### Модуль 4: Behavior-Driven Development (BDD)
**Опис поведінки системи**

- Given-When-Then структура
- Написання BDD тестів в Cypress
- Фокус на поведінці користувача
- Порівняння з традиційними тестами

📁 [Документація](./docs/04-bdd/README.md) | [Приклади](./docs/04-bdd/examples/) | [Вправи](./docs/04-bdd/exercises/)

### Модуль 5: Cypress-Cucumber-Preprocessor
**BDD з Gherkin синтаксисом**

- Інтеграція Cucumber з Cypress
- Створення feature файлів (Gherkin)
- Написання step definitions
- Повний workflow з Cucumber

📁 [Документація](./docs/05-cypress-cucumber/README.md) | [Приклади](./docs/05-cypress-cucumber/examples/)

### Модуль 6: Page Object Model (POM)
**Архітектурний паттерн для тестів**

- Концепція POM та її переваги
- Створення Page Object класів
- Використання POM в тестах
- Наслідування та композиція

📁 [Документація](./docs/06-page-object-model/README.md) | [Приклади](./docs/06-page-object-model/examples/) | [Вправи](./docs/06-page-object-model/exercises/)

## 🚀 Швидкий старт

### Передумови

- **Node.js**: версія >= 16.x
- **npm**: версія >= 8.x
- **Базові знання JavaScript** (рекомендовано)

### Встановлення

1. **Перевірте встановлення Node.js:**
   ```bash
   node --version
   npm --version
   ```

2. **Перейдіть в папку проекту:**
   ```bash
   cd examples/test-frameworks/cypress
   ```

3. **Встановіть залежності:**
   ```bash
   npm install
   ```

4. **Запустіть Cypress:**
   ```bash
   npx cypress open
   ```

📖 **Детальні інструкції:** Перегляньте [README.md](./examples/test-frameworks/cypress/README.md) в папці проекту

## 📁 Структура проекту

```
Selectors_and_Test_aproaches/
├── docs/                                    # Документація модулів
│   ├── 01-selectors/                       # Модуль 1: Селектори
│   │   ├── README.md                        # Теоретичне пояснення
│   │   ├── examples/                        # Практичні приклади
│   │   ├── exercises/                       # Практичні вправи
│   │   └── scenarios/                       # Реальні сценарії
│   ├── 02-tdd/                             # Модуль 2: TDD
│   ├── 03-ddt/                             # Модуль 3: DDT
│   ├── 04-bdd/                             # Модуль 4: BDD
│   ├── 05-cypress-cucumber/                # Модуль 5: Cucumber
│   └── 06-page-object-model/               # Модуль 6: POM
├── examples/test-frameworks/cypress/       # Cypress проект
│   ├── cypress/
│   │   ├── e2e/                            # Тестові файли
│   │   │   ├── POM/                        # ⭐ Page Object Model тести
│   │   │   │   ├── text-box-test.cy.js     # 4 тести для Text Box
│   │   │   │   ├── buttons-test.cy.js      # 4 тести для Buttons
│   │   │   │   └── README.md               # Документація POM
│   │   │   ├── BDD/                        # ⭐ BDD тести з Cucumber
│   │   │   │   ├── text-box.feature        # 5 сценаріїв для Text Box
│   │   │   │   ├── buttons.feature        # 4 сценарії для Buttons
│   │   │   │   └── README.md               # Документація BDD
│   │   │   ├── 07-selectors/               # Тести селекторів
│   │   │   ├── 08-tdd/                     # TDD тести
│   │   │   ├── 09-ddt/                     # DDT тести
│   │   │   ├── 10-bdd/                     # BDD тести
│   │   │   ├── 11-cucumber/                # Cucumber тести
│   │   │   └── 12-pom/                     # POM тести
│   │   ├── fixtures/                       # Тестові дані
│   │   └── support/                        # Підтримуючі файли
│   │       ├── pages/                      # ⭐ Page Objects для POM
│   │       │   ├── BasePage.js
│   │       │   ├── TextBoxPage.js
│   │       │   └── ButtonsPage.js
│   │       └── step-definitions/           # ⭐ Step definitions для BDD
│   │           ├── text-box.steps.js
│   │           ├── buttons.steps.js
│   │           └── common.steps.js
│   ├── package.json
│   ├── cypress.config.js
│   └── README.md                           # Документація проекту
├── prezentations/                          # Презентації
└── README.md                               # Цей файл
```

## 🎯 Як використовувати курс

### Для студентів

1. **Почніть з встановлення** - дотримуйтесь [SETUP.md](./SETUP.md)
2. **Вивчайте модулі послідовно** - від Модуля 1 до Модуля 6
3. **Читайте теоретичний матеріал** - кожен модуль має README.md
4. **Переглядайте приклади** - всі приклади готові до запуску
5. **Виконуйте вправи** - закріплюйте матеріал практикою
6. **Запускайте тести** - перевіряйте свої знання

### Рекомендована послідовність

1. **Модуль 1: Селектори** - фундамент для всіх тестів
2. **Модуль 2: TDD** - методологія розробки
3. **Модуль 3: DDT** - робота з даними
4. **Модуль 4: BDD** - опис поведінки
5. **Модуль 5: Cucumber** - інструмент для BDD
6. **Модуль 6: POM** - архітектурний паттерн

## 💻 Запуск прикладів

### Відкриття Cypress Test Runner

```bash
cd examples/test-frameworks/cypress
npx cypress open
```

### Запуск конкретного модуля

```bash
# POM тести (Page Object Model)
npm run test:pom

# BDD тести (Behavior-Driven Development)
npm run test:bdd

# Модуль 1: Селектори
npm run test:selectors

# Модуль 2: TDD
npm run test:tdd

# Модуль 3: DDT
npm run test:ddt
```

### Запуск всіх тестів

```bash
npm test
```

### ⭐ Готові робочі приклади

Проект містить **повнофункціональні приклади** POM та BDD тестів для сайту [demoqa.com](https://demoqa.com/):

**POM тести:**
- ✅ `cypress/e2e/POM/text-box-test.cy.js` - 4 тести
- ✅ `cypress/e2e/POM/buttons-test.cy.js` - 4 тести
- **Всього: 8 тестів, всі успішні**

**BDD тести:**
- ✅ `cypress/e2e/BDD/text-box.feature` - 5 сценаріїв
- ✅ `cypress/e2e/BDD/buttons.feature` - 4 сценарії
- **Всього: 9 сценаріїв, всі успішні**

📖 **Детальна документація:** [examples/test-frameworks/cypress/README.md](./examples/test-frameworks/cypress/README.md)

## 📝 Приклади використання

### Приклад 1: Page Object Model (POM)

```javascript
// Використання Page Object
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

### Приклад 2: Behavior-Driven Development (BDD)

```gherkin
# Feature файл (Gherkin)
Feature: Text Box Form
  Scenario: Successfully fill form
    Given I open the Text Box page
    When I fill the "Full Name" field with "John Doe"
    And I click the "Submit" button
    Then I should see the output data "John Doe"
```

```javascript
// Step definitions
Given('I open the Text Box page', () => {
  cy.visit('/text-box');
});

When('I fill the {string} field with {string}', (fieldName, value) => {
  cy.get('#userName').type(value);
});

Then('I should see the output data {string}', (expectedText) => {
  cy.get('#output').should('contain', expectedText);
});
```

### Приклад 3: Data-Driven Testing

```javascript
describe('Login with fixtures', () => {
  it('should login with different users', () => {
    cy.fixture('users').then(users => {
      users.forEach(user => {
        cy.visit('/login');
        cy.get('#username').type(user.username);
        cy.get('#password').type(user.password);
        cy.get('#submit').click();
        // Перевірки...
      });
    });
  });
});
```

## 🛠 Технічні деталі

### Версії та залежності

- **Node.js**: >= 16.x
- **Cypress**: ^15.0.0
- **cypress-cucumber-preprocessor**: ^4.3.1

### Демо-сайти для тестування

- **demoqa.com** ⭐ - основний сайт для практичних вправ (POM та BDD тести)
  - Text Box: https://demoqa.com/text-box
  - Buttons: https://demoqa.com/buttons
- **the-internet.herokuapp.com** - складніші сценарії (форми, алерти)
- **example.com** - базові тести селекторів
- **jsonplaceholder.typicode.com** - API тести

## 📚 Додаткові ресурси

### Офіційна документація

- [Cypress Documentation](https://docs.cypress.io/)
- [Cucumber Documentation](https://cucumber.io/docs/)
- [Node.js Documentation](https://nodejs.org/docs/)

### Корисні посилання

- [CSS Selectors Reference](https://www.w3schools.com/cssref/css_selectors.asp)
- [XPath Tutorial](https://www.w3schools.com/xml/xpath_intro.asp)
- [TDD Best Practices](https://www.agilealliance.org/glossary/tdd/)

## 🎓 Для кого цей курс

- ✅ **Початківці** - студенти без досвіду в тестуванні
- ✅ **QA інженери** - бажають вивчити автоматизацію
- ✅ **Розробники** - хочуть додати тестування до своїх навичок
- ✅ **Студенти** - вивчення основ автоматизованого тестування

## 🤝 Внесок

Якщо ви знайшли помилку або маєте пропозиції:

1. Створіть Issue
2. Або внесіть зміни через Pull Request

## 📄 Ліцензія

MIT License - дивіться файл LICENSE для деталей.

---

**Приємного навчання та успішного тестування! 🚀**
