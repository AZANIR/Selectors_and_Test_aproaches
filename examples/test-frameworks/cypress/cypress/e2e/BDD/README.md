# Behavior-Driven Development (BDD) - Приклади тестів

Ця папка містить приклади тестів, реалізованих з використанням підходу **Behavior-Driven Development (BDD)** з **Cucumber** та **Gherkin** синтаксисом.

## Структура

```
BDD/
├── text-box.feature         # Feature файл для Text Box (Gherkin)
├── buttons.feature          # Feature файл для Buttons (Gherkin)
└── README.md                # Цей файл
```

## Step Definitions

Step definitions знаходяться в `cypress/support/step-definitions/`:

- **text-box.steps.js** - step definitions для Text Box feature
- **buttons.steps.js** - step definitions для Buttons feature
- **common.steps.js** - загальні step definitions

## Як запустити тести

### Всі BDD тести:
```bash
npm run test:bdd
```

### Конкретний feature файл:
```bash
npx cypress run --spec "cypress/e2e/BDD/text-box.feature"
```

### Відкрити Cypress Test Runner:
```bash
npx cypress open
```

## Результати тестів

✅ **text-box.feature**: 5 сценаріїв - всі пройшли
✅ **buttons.feature**: 4 сценарії - всі пройшли

**Всього**: 9 сценаріїв, всі успішні

## Переваги BDD підходу

1. **Зрозумілість** - тести читаються як документація
2. **Співпраця** - технічні та нетехнічні члени команди розуміють тести
3. **Фокус на поведінці** - тести описують що система робить
4. **Документація** - тести стають живою документацією системи

## Приклад Gherkin сценарію

```gherkin
Feature: Text Box Form
  As a user
  I want to fill the Text Box form
  So that I can verify the displayed data

  Scenario: Successfully fill all form fields
    Given I open the Text Box page
    When I fill the "Full Name" field with "John Doe"
    And I fill the "Email" field with "john.doe@example.com"
    And I click the "Submit" button
    Then I should see the output data "John Doe"
```

## Структура Given-When-Then

- **Given** - початковий стан (Given I open the Text Box page)
- **When** - дія користувача (When I fill the "Full Name" field)
- **Then** - очікуваний результат (Then I should see the output data)

