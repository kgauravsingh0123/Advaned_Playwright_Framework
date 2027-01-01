import { test } from "@fixtures/test-base";
import { credentials } from "@config/credentials";

test.describe("ttacart-login", () => {
  test("logs in with valid credentials", async ({
    loginPage,

  }) => {
    await loginPage.open();
    await loginPage.loginAs(
      credentials.standardUser,
      credentials.password,
    );

  });
});