import { test, expect } from '@playwright/test';

test.describe('Mantine React Table - Row Count', () => {

    const DetailPanelUrl = 'https://www.mantine-react-table.dev/iframe.html?args=&id=features-detail-panel-examples--detail-panel-enabled&viewMode=story'

  // Test to verify that there are always 5 rows of data present in the table.
  test('should verify that there are 5 rows in the table and take a screenshot on failure', async ({ page }) => {
    
    await page.goto(DetailPanelUrl);
    await page.waitForTimeout(3000)
    // Instead of waiting for the row, we'll wait for the expand button
    await page.locator('tbody tr button[aria-label="Expand"]').first().waitFor({ state: 'visible' });

    // Now, locate all the data rows inside the table body.
    // We will use a more specific locator to count only the rows that have a button.
    const allRows = page.locator('tbody tr:has(button[aria-label="Expand"])');

    try {
      // Use `toHaveCount()` to assert that the number of located rows is exactly 5.
      await expect(allRows).toHaveCount(5);
    } catch (e) {
      // If the assertion fails, this block will execute.
      // We take a screenshot with a descriptive name.
      await page.screenshot({ path: 'row-count-mismatch.png' });
      throw e;
    }
  });
});
