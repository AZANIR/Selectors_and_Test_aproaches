/**
 * TextBoxPage - Page Object для сторінки Text Box на demoqa.com
 * URL: https://demoqa.com/text-box
 */
const BasePage = require('./BasePage');

const BasePageClass = require('./BasePage').default;

class TextBoxPage extends BasePageClass {
  // Селектори елементів сторінки
  selectors = {
    fullNameInput: '#userName',
    emailInput: '#userEmail',
    currentAddressTextarea: '#currentAddress',
    permanentAddressTextarea: '#permanentAddress',
    submitButton: '#submit',
    outputName: '#output #name',
    outputEmail: '#output #email',
    outputCurrentAddress: '#output #currentAddress',
    outputPermanentAddress: '#output #permanentAddress'
  };

  /**
   * Відкриває сторінку Text Box
   */
  visit() {
    super.visit('/text-box');
  }

  /**
   * Заповнює поле Full Name
   * @param {string} fullName - повне ім'я
   */
  fillFullName(fullName) {
    this.type(this.selectors.fullNameInput, fullName);
  }

  /**
   * Заповнює поле Email
   * @param {string} email - email адреса
   */
  fillEmail(email) {
    this.type(this.selectors.emailInput, email);
  }

  /**
   * Заповнює поле Current Address
   * @param {string} address - поточна адреса
   */
  fillCurrentAddress(address) {
    this.type(this.selectors.currentAddressTextarea, address);
  }

  /**
   * Заповнює поле Permanent Address
   * @param {string} address - постійна адреса
   */
  fillPermanentAddress(address) {
    this.type(this.selectors.permanentAddressTextarea, address);
  }

  /**
   * Заповнює всю форму одним викликом
   * @param {Object} data - об'єкт з даними форми
   */
  fillForm(data) {
    if (data.fullName) this.fillFullName(data.fullName);
    if (data.email) this.fillEmail(data.email);
    if (data.currentAddress) this.fillCurrentAddress(data.currentAddress);
    if (data.permanentAddress) this.fillPermanentAddress(data.permanentAddress);
  }

  /**
   * Натискає кнопку Submit
   */
  clickSubmit() {
    this.click(this.selectors.submitButton);
  }

  /**
   * Перевіряє виведені дані після відправки форми
   * @param {Object} expectedData - очікувані дані
   */
  verifyOutput(expectedData) {
    if (expectedData.fullName) {
      this.shouldContainText(this.selectors.outputName, expectedData.fullName);
    }
    if (expectedData.email) {
      this.shouldContainText(this.selectors.outputEmail, expectedData.email);
    }
    if (expectedData.currentAddress) {
      this.shouldContainText(this.selectors.outputCurrentAddress, expectedData.currentAddress);
    }
    if (expectedData.permanentAddress) {
      this.shouldContainText(this.selectors.outputPermanentAddress, expectedData.permanentAddress);
    }
  }
}

module.exports = new TextBoxPage();

