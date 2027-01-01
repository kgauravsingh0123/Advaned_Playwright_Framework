import { credentials } from "@/config/credentials";
import { BasePage } from "./BasePage";
import {Page,Locator, expect} from "@playwright/test";

export type flex=string | Locator;

export class CheckoutOne extends BasePage{
           static readonly PATH="https://app.thetestingacademy.com/playwright/ttacart/";

           protected readonly page:Page;
           private readonly title:Locator;
           private readonly firstName:Locator;
           private readonly lastName:Locator;
           private readonly postalCode:Locator;
           private readonly continueBtn:Locator;
           

           constructor(page:Page){
            super(page,"cart page");
            this.page=page;
            this.title=page.locator('[data-test="title"]');
            this.firstName=page.locator('[id="first-name"]');
            this.lastName=page.locator('[id="last-name"]');
            this.postalCode=page.locator('[id="postal-code"]');
            this.continueBtn=page.locator('[id="continue-btn"]');
           }

           async open():Promise<void>{
            await this.goto(CheckoutOne.PATH);
           }

           async inputting(firstName:string,lastName:string,postalCode:string):Promise<void>{
            await this.el.fill(this.firstName,firstName);
            await this.el.fill(this.lastName,lastName);
            await this.el.fill(this.postalCode,postalCode);
            await this.el.click(this.continueBtn);
           }
          
           async asserting():Promise<void>{
              await expect(this.title).toHaveText("Checkout: Your Information");
           }


}