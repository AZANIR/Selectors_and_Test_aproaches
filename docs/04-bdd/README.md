# Модуль 4: Behavior-Driven Development (BDD)

## Що таке BDD?

**Behavior-Driven Development (BDD)** - це підхід до розробки програмного забезпечення, який фокусується на описі поведінки системи з точки зору користувача.

BDD використовує структуру **Given-When-Then** для опису сценаріїв у зрозумілій для всіх мові.

## Чому це важливо?

1. **Зрозумілість** - тести читаються як документація
2. **Співпраця** - технічні та нетехнічні члени команди розуміють тести
3. **Фокус на поведінці** - тести описують що система робить, а не як
4. **Документація** - тести стають живою документацією системи

## Given-When-Then структура

### Given (Дано) - Початковий стан
Описує початковий стан системи перед виконанням дії.

### When (Коли) - Дія
Описує дію, яку виконує користувач або система.

### Then (Тоді) - Очікуваний результат
Описує очікуваний результат після виконання дії.

### Приклад:

```javascript
describe('Login functionality', () => {
  it('should allow user to login with valid credentials', () => {
    // Given: Користувач знаходиться на сторінці логіну
    cy.visit('/login');
    
    // When: Користувач вводить валідні дані та натискає кнопку Login
    cy.get('#username').type('user1');
    cy.get('#password').type('password123');
    cy.get('#submit').click();
    
    // Then: Користувач перенаправляється на dashboard
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome').should('be.visible');
  });
});
```

## BDD в Cypress

Cypress підтримує BDD підхід через структуру тестів та коментарі.

### Приклад BDD тесту:

```javascript
describe('User Login', () => {
  it('User can login with valid credentials', () => {
    // Given: User is on login page
    cy.visit('https://the-internet.herokuapp.com/login');
    
    // When: User enters valid credentials and clicks login
    cy.get('input[type="text"]').type('tomsmith');
    cy.get('input[type="password"]').type('SuperSecretPassword!');
    cy.get('button[type="submit"]').click();
    
    // Then: User is redirected to secure area
    cy.url().should('include', '/secure');
    cy.contains('You logged into a secure area!').should('be.visible');
  });
});
```

## Переваги BDD

1. **Зрозумілість** - тести читаються як історії
2. **Співпраця** - всі члени команди розуміють тести
3. **Документація** - тести описують поведінку системи
4. **Фокус на користувачі** - тести описують що робить користувач

## Наступні кроки

- Перегляньте [практичні приклади](./examples/) для детального вивчення
- Виконайте [практичні вправи](./exercises/exercises.md) для закріплення матеріалів
- Ознайомтеся з [Cucumber інтеграцією](../05-cypress-cucumber/) для повної BDD підтримки

