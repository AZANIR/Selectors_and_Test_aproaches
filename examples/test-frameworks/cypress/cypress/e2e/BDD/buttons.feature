# Feature file for testing Buttons page on demoqa.com
# Using BDD approach with Gherkin syntax

Feature: Buttons on page
  As a user
  I want to interact with different types of buttons
  So that I can verify different click types

  Background:
    Given I open the Buttons page

  Scenario: Double click on button
    When I perform double click on "Double Click Me" button
    Then I should see message "You have done a double click"

  Scenario: Right click on button
    When I perform right click on "Right Click Me" button
    Then I should see message "You have done a right click"

  Scenario: Regular click on button
    When I perform click on "Click Me" button
    Then I should see message "You have done a dynamic click"

  Scenario: All click types on one page
    When I perform double click on "Double Click Me" button
    And I perform right click on "Right Click Me" button
    And I perform click on "Click Me" button
    Then I should see message "You have done a double click"
    And I should see message "You have done a right click"
    And I should see message "You have done a dynamic click"
