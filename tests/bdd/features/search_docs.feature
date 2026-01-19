
Feature: Search docs
  As a user I want to open the docs so I can learn

  Scenario: Navigate to docs via top link
    Given I am on the home page
    When I open the "Docs" link
    Then I should see a page title containing "Playwright"
