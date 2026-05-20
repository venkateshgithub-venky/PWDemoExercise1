import { test as basetest, expect, Page } from "@playwright/test";
import { SaucedemoLoginPage } from "../Pages/demosauce-login.page";
import { SaucedemoHomePage } from "../Pages/demosause-home.page";

type MyTestFixture = {
  SaucedemoLoginPage: SaucedemoLoginPage;
  saucedemoHomePage: SaucedemoHomePage;
  loginTosaucedemoApp: void;
};

export const test = basetest.extend<MyTestFixture>({
  
  //Login Page Fixture
  SaucedemoLoginPage: async ({ page }, use) => {
    const loginPage = new SaucedemoLoginPage(page);
    await use(loginPage);
  },

  //Home Page Fixture
  saucedemoHomePage: async ({ page }, use) => {
    const homePage = new SaucedemoHomePage(page);
    await use(homePage);
  },
});
export { expect };