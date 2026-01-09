# Cypress Test Framework - POM та BDD приклади

Цей проект містить приклади тестів для сайту [demoqa.com](https://demoqa.com/) з використанням двох підходів:
- **Page Object Model (POM)**
- **Behavior-Driven Development (BDD)** з Cucumber

## 📁 Структура проекту

```
cypress/
├── e2e/
│   ├── POM/                    # Page Object Model тести
│   │   ├── text-box-test.cy.js
│   │   ├── buttons-test.cy.js
│   │   └── README.md
│   └── BDD/                     # BDD тести з Cucumber
│       ├── text-box.feature
│       ├── buttons.feature
│       └── README.md
├── support/
│   ├── pages/                   # Page Objects
│   │   ├── BasePage.js
│   │   ├── TextBoxPage.js
│   │   └── ButtonsPage.js
│   └── step-definitions/        # Cucumber step definitions
│       ├── text-box.steps.js
│       ├── buttons.steps.js
│       └── common.steps.js
└── config.js
```

## 🚀 Швидкий старт

### Встановлення залежностей

```bash
npm install
```

### Запуск тестів

#### Всі тести:
```bash
npm test
```

#### Тільки POM тести:
```bash
npm run test:pom
```

#### Тільки BDD тести:
```bash
npm run test:bdd
```

#### Відкрити Cypress Test Runner:
```bash
npx cypress open
```

## ✅ Результати тестів

### POM тести
- ✅ **text-box-test.cy.js**: 4 тести - всі пройшли
- ✅ **buttons-test.cy.js**: 4 тести - всі пройшли
- **Всього**: 8 тестів, всі успішні

### BDD тести
- ✅ **text-box.feature**: 5 сценаріїв - всі пройшли
- ✅ **buttons.feature**: 4 сценарії - всі пройшли
- **Всього**: 9 сценаріїв, всі успішні

## 📖 Детальна інформація

- [POM тести](./cypress/e2e/POM/README.md) - документація по Page Object Model
- [BDD тести](./cypress/e2e/BDD/README.md) - документація по Behavior-Driven Development

## 🌐 Тестовий сайт

Всі тести працюють з сайтом [demoqa.com](https://demoqa.com/):
- **Text Box**: https://demoqa.com/text-box
- **Buttons**: https://demoqa.com/buttons

## 🔧 Технології

- **Cypress**: ^15.0.0
- **cypress-cucumber-preprocessor**: ^4.3.1
- **Node.js**: >= 16.x

---

**Всі тести успішно проходять! 🎉**

