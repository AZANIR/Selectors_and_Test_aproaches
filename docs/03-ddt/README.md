# Модуль 3: Data-Driven Testing (DDT)

## Що таке DDT?

**Data-Driven Testing (DDT)** - це підхід до автоматизованого тестування, при якому тестові дані зберігаються окремо від тестового коду, а один тест виконується з різними наборами даних.

Основна ідея DDT полягає в тому, що один тест може перевірити багато сценаріїв, використовуючи різні набори даних.

## Чому це важливо?

1. **Менше дублювання коду** - один тест для багатьох сценаріїв
2. **Легке додавання нових тестових даних** - просто додаєте новий рядок у файл
3. **Покращена підтримуваність** - зміни даних не вимагають змін у коді
4. **Масштабованість** - легко додавати нові тестові сценарії
5. **Чіткість** - дані відокремлені від логіки тесту

## Як працює DDT?

### Традиційний підхід (без DDT):

```javascript
// Дублювання коду для кожного тестового випадку
it('should login with user1', () => {
  cy.visit('/login');
  cy.get('#username').type('user1');
  cy.get('#password').type('pass1');
  cy.get('#submit').click();
  cy.url().should('include', '/dashboard');
});

it('should login with user2', () => {
  cy.visit('/login');
  cy.get('#username').type('user2');
  cy.get('#password').type('pass2');
  cy.get('#submit').click();
  cy.url().should('include', '/dashboard');
});
```

### DDT підхід:

```javascript
// Один тест для всіх випадків
const users = [
  { username: 'user1', password: 'pass1' },
  { username: 'user2', password: 'pass2' }
];

users.forEach(user => {
  it(`should login with ${user.username}`, () => {
    cy.visit('/login');
    cy.get('#username').type(user.username);
    cy.get('#password').type(user.password);
    cy.get('#submit').click();
    cy.url().should('include', '/dashboard');
  });
});
```

## Використання fixtures в Cypress

Cypress надає вбудовану підтримку для роботи з тестовими даними через **fixtures**.

### Структура fixtures:

```
cypress/
  fixtures/
    users.json
    products.json
    test-data.json
```

### Приклад використання:

```javascript
// fixtures/users.json
[
  { "username": "user1", "password": "pass1", "expected": "success" },
  { "username": "user2", "password": "pass2", "expected": "success" },
  { "username": "invalid", "password": "wrong", "expected": "error" }
]

// test.cy.js
describe('Login with fixtures', () => {
  it('should login with different users', () => {
    cy.fixture('users').then(users => {
      users.forEach(user => {
        cy.visit('/login');
        cy.get('#username').type(user.username);
        cy.get('#password').type(user.password);
        cy.get('#submit').click();
        
        if (user.expected === 'success') {
          cy.url().should('include', '/dashboard');
        } else {
          cy.contains('Invalid credentials').should('be.visible');
        }
      });
    });
  });
});
```

## Типи тестових даних

### 1. JSON файли (найпоширеніший)

```json
// fixtures/users.json
[
  {
    "id": 1,
    "username": "admin",
    "password": "admin123",
    "role": "administrator"
  },
  {
    "id": 2,
    "username": "user",
    "password": "user123",
    "role": "user"
  }
]
```

### 2. CSV файли

```csv
username,password,expected
admin,admin123,success
user,user123,success
invalid,wrong,error
```

### 3. JavaScript об'єкти

```javascript
// test-data.js
export const testUsers = [
  { username: 'user1', password: 'pass1' },
  { username: 'user2', password: 'pass2' }
];
```

## Переваги DDT

1. **Менше коду** - один тест замість багатьох
2. **Легке додавання даних** - просто додаєте новий рядок
3. **Покращена підтримуваність** - дані окремо від коду
4. **Масштабованість** - легко додавати нові сценарії
5. **Чіткість** - дані структуровані та зрозумілі

## Недоліки DDT

1. **Складність налагодження** - важче знайти проблему з конкретними даними
2. **Обмежена гнучкість** - складніші сценарії можуть вимагати окремих тестів
3. **Залежність від даних** - зміна структури даних може зламати тести

## Найкращі практики DDT

1. **Використовуйте fixtures** - зберігайте дані в окремих файлах
2. **Структуровані дані** - використовуйте JSON для складних структур
3. **Валідація даних** - перевіряйте наявність необхідних полів
4. **Описові назви** - використовуйте зрозумілі назви для тестових випадків
5. **Окремо позитивні та негативні** - розділяйте успішні та невдалі сценарії

## Наступні кроки

- Перегляньте [практичні приклади](./examples/) для детального вивчення
- Виконайте [практичні вправи](./exercises/exercises.md) для закріплення матеріалів
- Ознайомтеся з [реальними сценаріями](./scenarios/) застосування DDT

