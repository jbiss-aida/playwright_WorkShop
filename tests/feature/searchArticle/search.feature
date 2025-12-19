#language: en
@login @smoketest @tnr

Feature: Login
  I want to apply filter by article

  @login_valid
  Scenario: I search un article from the filter
    Given I am on the webshop home
    When I complete the field with "digital SLR Camera"
    And I click on the button "Search"
    Then The article should display 
    And  the product price should be at least 500 
    