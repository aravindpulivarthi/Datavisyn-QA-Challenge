import { test, expect } from '@playwright/test';

test.describe('Mantine React Table - Edit and Cancel', () => {

    const EditUrl = 'https://www.mantine-react-table.dev/iframe.html?args=&id=features-editing-examples--editing-enabled-edit-mode-modal-default&viewMode=story'

  // Test A: Verify that clicking the "Cancel" button in the edit modal closes the modal
  test('should open and then cancel the edit modal', async ({ page }) => {
    
    await page.goto(EditUrl);
    await page.waitForTimeout(3000)

    // Find and click the "Edit" button for the first record.
    const editButton = page.locator("//tbody/tr[1]/td[1]/button[1]//*[name()='svg']");
    await expect(editButton).toBeVisible();
    await editButton.first().click();
    await page.waitForTimeout(3000);

    // Verify that the edit modal has appeared.
    const cancelButton = page.locator("//span[normalize-space()='Cancel']");
    await expect(cancelButton).toBeVisible();

    // Click the "Cancel" button to close the modal.
    await cancelButton.click();
    await page.waitForTimeout(2000)
    
    // Step 6: Verify that the modal has been closed.
    await expect(cancelButton).toBeHidden();
  });
  
  // Test B: Verify that clicking the "Save" button in the edit modal closes the modal.
    test('should open and then save the edit modal', async ({ page }) => {

    await page.goto(EditUrl);
    await page.waitForTimeout(3000)

    // Find and click the "Edit" button for the first record.
    const editButton = page.locator("//tbody/tr[1]/td[1]/button[1]//*[name()='svg']");
    await expect(editButton).toBeVisible();
    await editButton.first().click();
    await page.waitForTimeout(3000);

    // Step 4: Verify that the edit modal has appeared.
    const saveButton = page.locator("//span[normalize-space()='Save']");
    await expect(saveButton).toBeVisible();

    // Step 5: Click the "Save" button to close the modal.
    await saveButton.click();
    await page.waitForTimeout(2000);
    
    // Step 6: Verify that the modal has been closed.
    await expect(saveButton).toBeHidden();
  });
});
