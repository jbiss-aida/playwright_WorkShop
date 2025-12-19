#language: en
@login @smoketest @tnr

Feature: Login
  I want to log in to the webshop application

  @login_valid
  Scenario: I want to log in with valid credentials
    Given I am on the webshop application 
    When I click on log in Link 
    And I enter the login credentials
      | email    | jbissaida@gmail.com |
      | password | Test2025*           |
    And I click on the Sign In button
    Then I am redirected to the home page with the correct URL
