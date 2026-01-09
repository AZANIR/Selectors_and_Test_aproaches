# Feature file for testing Text Box page on demoqa.com
# Using BDD approach with Gherkin syntax

Feature: Text Box Form
  As a user
  I want to fill the Text Box form
  So that I can verify the displayed data

  Background:
    Given I open the Text Box page

  Scenario: Successfully fill all form fields
    When I fill the "Full Name" field with "John Doe"
    And I fill the "Email" field with "john.doe@example.com"
    And I fill the "Current Address" field with "123 Main Street"
    And I fill the "Permanent Address" field with "456 Second Street"
    And I click the "Submit" button
    Then I should see the output data "John Doe"
    And I should see the output data "john.doe@example.com"
    And I should see the output data "123 Main Street"
    And I should see the output data "456 Second Street"

  Scenario: Fill only required fields
    When I fill the "Full Name" field with "Jane Smith"
    And I fill the "Email" field with "jane.smith@example.com"
    And I click the "Submit" button
    Then I should see the output data "Jane Smith"
    And I should see the output data "jane.smith@example.com"

  Scenario Outline: Fill form with different data
    When I fill the "Full Name" field with "<fullName>"
    And I fill the "Email" field with "<email>"
    And I fill the "Current Address" field with "<currentAddress>"
    And I click the "Submit" button
    Then I should see the output data "<fullName>"
    And I should see the output data "<email>"

    Examples:
      | fullName    | email                  | currentAddress        |
      | Test User 1 | test1@example.com      | Address 1, City 1     |
      | Test User 2 | test2@example.com      | Address 2, City 2     |
      | Test User 3 | test3@example.com      | Address 3, City 3     |
