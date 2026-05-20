import { Page, expect, Locator } from "@playwright/test";

interface Locators {
  loginPageHeading: Locator;
  usernameInputBox: Locator;
  passwordInputBox: Locator;
  loginButton: Locator;
  loginSuccessfulText: Locator;
  logoutButton: Locator;
  productTitle : Locator;
  
}

export class SaucedemoLoginPage {
  constructor(readonly page: Page) {}

  public locators(): Locators {
    return {
      loginPageHeading: this.page.getByRole("heading", { name: "Swag Labs" }),
      usernameInputBox: this.page.getByRole("textbox", { name: "Username" }),
      passwordInputBox: this.page.getByRole("textbox", { name: "Password" }),
      loginButton: this.page.locator('[data-test="login-button"]'),
      loginSuccessfulText: this.page.getByText("Products"),
      logoutButton: this.page.getByRole("link", { name: "Logout" }),
      productTitle: this.page.getByRole("heading", {name: "Products"}),
   
    };
  }

  public async navigateToLoginPage(): Promise<void> {
    await this.page.goto("https://www.saucedemo.com/", {
      waitUntil: "domcontentloaded",
    });
  }

   public async loginToSaucedemoApp(username: string, password: string): Promise<void> {

    await this.navigateToLoginPage();
    await expect(this.locators().loginButton).toBeVisible();
    await this.locators().usernameInputBox.click();
    await this.locators().usernameInputBox.fill(username);
    await this.locators().passwordInputBox.click();
    await this.locators().passwordInputBox.fill(password);
    await this.locators().loginButton.click();
  }
}