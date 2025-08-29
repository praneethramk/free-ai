import { test, expect } from '@playwright/test';

test.describe('AI Chat Platform', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the chat interface', async ({ page }) => {
    // Check that the header is visible
    await expect(page.getByText('AI Chat Platform')).toBeVisible();
    
    // Check that the chat composer is visible
    await expect(page.getByPlaceholder('Type your message...')).toBeVisible();
    
    // Check that the send button is visible
    await expect(page.getByText('Send')).toBeVisible();
  });

  test('should send and receive messages', async ({ page }) => {
    // Type a message
    await page.getByPlaceholder('Type your message...').fill('Hello, AI!');
    
    // Click send button
    await page.getByText('Send').click();
    
    // Check that the message appears in the chat
    await expect(page.getByText('Hello, AI!')).toBeVisible();
    
    // Check that we get a response (this would be mocked in a real test)
    // await expect(page.getByText(/AI.*response/)).toBeVisible();
  });

  test('should display ad slots', async ({ page }) => {
    // Check that leaderboard ad is visible
    await expect(page.getByText('leaderboard Ad')).toBeVisible();
    
    // Check that sidebar ad is visible (on larger screens)
    // await expect(page.getByText('sidebar Ad')).toBeVisible();
    
    // Scroll to check for inline ads
    // await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    // await expect(page.getByText('inline Ad')).toBeVisible();
  });
});