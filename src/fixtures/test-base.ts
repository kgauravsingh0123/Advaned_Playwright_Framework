import {test  as base} from "@playwright/test";

import { LoginPage } from "@/pages/LoginPage";
import { InventoryPage } from "@/pages/InventoryPage";
import { CartPage } from "@/pages/CartPage";
import { CheckoutOne } from "@/pages/CheckoutStepOnePage";
import { CheckoutTwo } from "@/pages/CheckoutCompletePage";

export type TestFixtures={
    loginPage:LoginPage;
    inventoryPage:InventoryPage;
    cartPage:CartPage;
    checkoutOne:CheckoutOne;
    checkoutTwo:CheckoutTwo
};

export const test=base.extend<TestFixtures>({
    loginPage:async ({page},use)=>{
        await  use(new LoginPage(page));
    },
    inventoryPage:async ({page},use)=>{
        await use(new InventoryPage(page));
    },
    cartPage:async ({page},use)=>{
        await use(new CartPage(page));
    },
    checkoutOne:async ({page},use)=>{
        await  use (new CheckoutOne(page));
    },
    checkoutTwo:async({page},use)=>{
        await use(new CheckoutTwo(page));
    }

});