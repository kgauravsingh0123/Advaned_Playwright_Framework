import { credentials } from "@/config/credentials";
import { LoginPage } from "@/pages/LoginPage";
import { test} from "@fixtures/test-base";

test("using cart page",async ({loginPage,cartPage,inventoryPage})=>{
    await loginPage.open();
    await loginPage.loginAs(credentials.standardUser,credentials.password);
    await inventoryPage.selecItem();
   await inventoryPage.assertLoaded();
   await cartPage.clickContinue();
   await cartPage.assertion();
})