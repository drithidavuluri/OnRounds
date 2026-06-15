import { test, expect } from "@playwright/test";

test.describe("Landing page", () => {
  test("redirects unauthenticated users to landing", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/landing/);
  });

  test("landing page has correct title", async ({ page }) => {
    await page.goto("/landing");
    await expect(page).toHaveTitle(/OnRounds/);
  });

  test("shows login and signup links", async ({ page }) => {
    await page.goto("/landing");
    await expect(page.getByRole("link", { name: /sign in|log in/i }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /get started|sign up/i }).first()).toBeVisible();
  });
});

test.describe("Auth pages", () => {
  test("login page renders email and password fields", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByLabel(/email/i)).toBeVisible();
    await expect(page.getByLabel(/password/i)).toBeVisible();
  });

  test("signup page renders role selector", async ({ page }) => {
    await page.goto("/signup");
    await expect(page.getByText(/doctor/i).first()).toBeVisible();
  });
});

test.describe("Public pages", () => {
  test("doctors listing page loads", async ({ page }) => {
    await page.goto("/doctors");
    await expect(page).toHaveTitle(/Doctors/i);
  });

  test("hospitals listing page loads", async ({ page }) => {
    await page.goto("/hospitals");
    await expect(page).toHaveTitle(/Hospitals/i);
  });
});
