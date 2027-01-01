import {test } from "@fixtures/test-base";
import { InventoryPage } from "@/pages/InventoryPage";
import { credentials } from "@/config/credentials";


test.describe("inventory page",()=>{
    test("select items",async ({inventoryPage,loginPage,cartPage,checkoutOne,checkoutTwo})=>{

      await test.step("login Page",async()=>{
        await loginPage.open();
        await loginPage.loginAs(credentials.standardUser,credentials.password);
        })

      await test.step("InventoryPage Page",async()=>{
         await inventoryPage.assertLoaded();
         await inventoryPage.selecItem();
        
        })

       await test.step("cartPage Page",async()=>{
          await cartPage.assertion();
          await cartPage.clickContinue();
        
        })

        await test.step("cartPage Page",async()=>{
          await checkoutOne.asserting();
          await checkoutOne.inputting(credentials.firstName,credentials.lastName,credentials.postalCode);
        
        })

        await test.step("cartPage Page",async()=>{
        await  checkoutTwo.asserting();
        await checkoutTwo.finishing();
        
        })


    })
})