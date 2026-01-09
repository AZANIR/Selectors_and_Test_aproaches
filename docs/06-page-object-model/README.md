# Модуль 6: Page Object Model (POM)

## Що таке POM?

**Page Object Model (POM)** - це паттерн проектування, який інкапсулює елементи сторінки та методи роботи з ними в окремі класи.

## Переваги POM

1. **Повторне використання** - один Page Object для багатьох тестів
2. **Підтримуваність** - зміни в одному місці
3. **Читабельність** - тести стають більш зрозумілими
4. **Інкапсуляція** - деталі реалізації приховані

## Приклад Page Object

```javascript
// pages/LoginPage.js
class LoginPage {
  visit() {
    cy.visit('https://the-internet.herokuapp.com/login');
  }
  
  fillUsername(username) {
    cy.get('input[type="text"]').type(username);
  }
  
  fillPassword(password) {
    cy.get('input[type="password"]').type(password);
  }
  
  clickLogin() {
    cy.get('button[type="submit"]').click();
  }
  
  login(username, password) {
    this.fillUsername(username);
    this.fillPassword(password);
    this.clickLogin();
  }
}

export default new LoginPage();
```

## Використання в тестах

```javascript
// test.cy.js
import LoginPage from '../support/pages/LoginPage';

describe('Login tests', () => {
  it('should login successfully', () => {
    LoginPage.visit();
    LoginPage.login('tomsmith', 'SuperSecretPassword!');
    cy.url().should('include', '/secure');
  });
});
```

## Наступні кроки

- Перегляньте [практичні приклади](./examples/) для детального вивчення

