QA Challenge Solution: Mantine React Table

This repository contains a solution for the datavisyn QA Challenge. It utilizes Playwright to automate end-to-end tests for key features of the Mantine React Table component, as hosted on its public Storybook instance.

Prerequisites
To run these tests, you will need the following installed on your system:

Node.js (LTS is recommended)

npm (comes with Node.js)

Git

Setup and Execution
Follow these steps to set up the project and run the tests:

Clone the repository:

git clone [your-repository-url]
cd [your-repository-name]

Install dependencies:

npm install

Run the tests:

npx playwright test

This command will run all test files in the tests directory.

TEST CASES:

The following test cases are automated within this project.

Test Case 1: Row Count Verification
This test verifies that the table initially renders the correct number of rows for a specific feature story.

Test Name: should verify that there are 5 rows in the table

Manual Steps:

Navigate to the Detail Panel Storybook page: https://www.mantine-react-table.dev/iframe.html?args=&id=features-detail-panel-examples--detail-panel-enabled&viewMode=story

Wait for the table to load.

Manually count the number of data rows present in the table (excluding headers or footers).

Verify that the count is exactly 5.

Test Case 2:

A) Edit Modal - Cancel Functionality
This test validates that a user can open the edit modal for a record and then cancel the action, returning to the table without saving changes.

Test Name: should open and then cancel the edit modal

Manual Steps:

Navigate to the Edit Modal Storybook page: https://www.mantine-react-table.dev/iframe.html?args=&id=features-editing-examples--editing-enabled-edit-mode-modal-default&viewMode=story

Click the "Edit" button (pencil icon) on the first row of the table.

A modal dialog should appear.

Click the "Cancel" button within the modal.

The modal should disappear, and you should be returned to the table view.

B) Edit Modal - Save Functionality
This test validates that a user can open the edit modal for a record and then save the action, closing the modal.

Test Name: should open and then save the edit modal

Manual Steps:

Navigate to the Edit Modal Storybook page: https://www.mantine-react-table.dev/iframe.html?args=&id=features-editing-examples--editing-enabled-edit-mode-modal-default&viewMode=story

Click the "Edit" button (pencil icon) on the first row of the table.

A modal dialog should appear.

Click the "Save" button within the modal.

The modal should disappear, and you should be returned to the table view.

Screenshots on Failure
For easy debugging, the Playwright configuration is set to automatically capture a screenshot whenever a test fails. The screenshots will be saved in the test-results directory after a test run. To view the full report with screenshots, run the following command:

npx playwright show-report
