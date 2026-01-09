# TDD Workflow: Покроковий процес

Цей документ описує детальний покроковий процес застосування TDD в автоматизованому тестуванні.

## Загальний workflow

```
┌─────────────┐
│  1. RED     │  ← Написання тесту (тест не проходить)
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  2. GREEN   │  ← Написання мінімального коду (тест проходить)
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ 3. REFACTOR │  ← Покращення коду (тести залишаються зеленими)
└──────┬──────┘
       │
       └───► Повторюємо цикл для наступної функціональності
```

## Детальний покроковий процес

### Крок 1: RED - Написання тесту

#### Що робимо:
1. **Аналізуємо вимоги** - що має робити функціональність?
2. **Пишемо тест** - описуємо очікувану поведінку через тест
3. **Запускаємо тест** - тест **повинен** не пройти (червоний)

#### Приклад:

```javascript
// Крок 1.1: Аналізуємо вимоги
// Вимога: Користувач повинен мати можливість залогінитися

// Крок 1.2: Пишемо тест
describe('Login functionality', () => {
  it('should allow user to login with valid credentials', () => {
    cy.visit('/login');
    cy.get('input[name="username"]').type('testuser');
    cy.get('input[name="password"]').type('password123');
    cy.get('button[type="submit"]').click();
    
    // Очікуваний результат
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome').should('be.visible');
  });
});

// Крок 1.3: Запускаємо тест
// Результат: ❌ Тест не проходить (червоний) - це нормально!
```

#### Чому тест не проходить?
- Функціональність ще не реалізована
- Елементи можуть не існувати
- Поведінка може відрізнятися від очікуваної

---

### Крок 2: GREEN - Написання мінімального коду

#### Що робимо:
1. **Аналізуємо помилку** - чому тест не проходить?
2. **Пишемо мінімальний код** - достатньо для проходження тесту
3. **Запускаємо тест** - тест **повинен** пройти (зелений)

#### Приклад:

```javascript
// Крок 2.1: Аналізуємо помилку
// Помилка: Елемент input[name="username"] не знайдено

// Крок 2.2: Пишемо мінімальний код (на фронтенді/бекенді)
// HTML:
<form id="login-form">
  <input name="username" type="text" />
  <input name="password" type="password" />
  <button type="submit">Login</button>
</form>

// JavaScript (мінімальна реалізація):
document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  window.location.href = '/dashboard';
});

// Крок 2.3: Запускаємо тест
// Результат: ✅ Тест проходить (зелений)!
```

#### Важливо:
- Не потрібно писати ідеальний код
- Достатньо мінімальної реалізації
- Мета - зробити тест зеленим

---

### Крок 3: REFACTOR - Покращення коду

#### Що робимо:
1. **Аналізуємо код** - що можна покращити?
2. **Рефакторимо** - покращуємо без зміни поведінки
3. **Запускаємо тести** - всі тести **повинні** залишатися зеленими

#### Приклад:

```javascript
// Крок 3.1: Аналізуємо код
// Проблеми:
// - Немає валідації
// - Немає обробки помилок
// - Код не структурований

// Крок 3.2: Рефакторимо
// Покращений JavaScript:
class LoginForm {
  constructor(formId) {
    this.form = document.getElementById(formId);
    this.init();
  }
  
  init() {
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }
  
  handleSubmit(e) {
    e.preventDefault();
    const username = this.form.querySelector('[name="username"]').value;
    const password = this.form.querySelector('[name="password"]').value;
    
    if (this.validate(username, password)) {
      this.login(username, password);
    }
  }
  
  validate(username, password) {
    if (!username || !password) {
      this.showError('Please fill all fields');
      return false;
    }
    return true;
  }
  
  login(username, password) {
    // API call або інша логіка
    window.location.href = '/dashboard';
  }
  
  showError(message) {
    // Показуємо помилку
  }
}

new LoginForm('login-form');

// Крок 3.3: Запускаємо тести
// Результат: ✅ Всі тести проходять (залишаються зеленими)!
```

#### Важливо:
- Не змінюємо поведінку
- Покращуємо структуру та читабельність
- Видаляємо дублювання
- Тести залишаються зеленими

---

## Практичний приклад: Повний цикл TDD

### Завдання: Створити функціональність "Add to Cart"

#### Крок 1: RED

```javascript
// Тест для додавання товару до кошика
describe('Add to Cart', () => {
  it('should add product to cart when button is clicked', () => {
    cy.visit('/products');
    cy.get('[data-testid="product-1"]').within(() => {
      cy.get('[data-testid="add-to-cart-btn"]').click();
    });
    
    cy.get('[data-testid="cart-count"]').should('contain', '1');
    cy.get('[data-testid="cart-icon"]').click();
    cy.get('[data-testid="cart-item"]').should('contain', 'Product 1');
  });
});

// Результат: ❌ Тест не проходить
```

#### Крок 2: GREEN

```javascript
// Мінімальна реалізація (HTML + JavaScript)
// HTML:
<div data-testid="product-1">
  <span>Product 1</span>
  <button data-testid="add-to-cart-btn" onclick="addToCart(1)">Add to Cart</button>
</div>
<span data-testid="cart-count">0</span>

// JavaScript:
let cart = [];
function addToCart(productId) {
  cart.push(productId);
  document.querySelector('[data-testid="cart-count"]').textContent = cart.length;
}

// Результат: ✅ Тест проходить
```

#### Крок 3: REFACTOR

```javascript
// Покращена реалізація
class ShoppingCart {
  constructor() {
    this.items = [];
    this.updateCartCount();
  }
  
  addItem(productId) {
    this.items.push({ id: productId, quantity: 1 });
    this.updateCartCount();
    this.saveToStorage();
  }
  
  updateCartCount() {
    const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('[data-testid="cart-count"]').textContent = count;
  }
  
  saveToStorage() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }
}

const cart = new ShoppingCart();

// Результат: ✅ Тести залишаються зеленими
```

---

## Переваги TDD workflow

1. **Чіткість вимог** - тест = специфікація
2. **Раннє виявлення проблем** - помилки виявляються на етапі написання тесту
3. **Покращена архітектура** - код, написаний з TDD, має кращу структуру
4. **Впевненість у рефакторингу** - тести дають впевненість при змінах
5. **Жива документація** - тести описують поведінку системи

---

## Типові помилки та як їх уникнути

### Помилка 1: Пропуск етапу RED
**Проблема**: Починаємо з коду, потім пишемо тести
**Рішення**: Завжди пишіть тест першим

### Помилка 2: Занадто складний тест на етапі RED
**Проблема**: Намагаємося покрити всю функціональність одразу
**Рішення**: Пишіть простий тест для однієї функціональності

### Помилка 3: Пропуск етапу REFACTOR
**Проблема**: Залишаємо код у мінімальному стані
**Рішення**: Завжди виділяйте час на покращення коду

### Помилка 4: Зміна поведінки під час REFACTOR
**Проблема**: Тести перестають проходити після рефакторингу
**Рішення**: Рефакторинг не повинен змінювати поведінку

---

## Висновок

TDD workflow - це потужний інструмент для створення якісного коду та тестів. Дотримуйтесь циклу Red-Green-Refactor, і ви отримаєте:
- ✅ Чіткі вимоги
- ✅ Якісний код
- ✅ Надійні тести
- ✅ Впевненість у змінах

**Пам'ятайте**: TDD - це не про тести, це про дизайн та якість! 🚀

