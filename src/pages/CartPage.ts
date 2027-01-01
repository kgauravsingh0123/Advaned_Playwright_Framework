import { UtilElementLocator } from "@/utils/UtilElementLocator";
import { BasePage } from "./BasePage";
import {expect,Locator,Page} from "@playwright/test";

export type flex= string | Locator;

export class CartPage extends BasePage {
    static readonly PATH:string="https://app.thetestingacademy.com/playwright/ttacart/cart";
     readonly page:Page;
    private readonly checkoutButton:Locator;
    private readonly removeButton:Locator;
    private readonly continurButton:Locator;
    private readonly title:Locator;

    constructor(page:Page){
        super(page,"cart Page");
        this.page=page;
        this.checkoutButton=page.locator("a.btn-primary");
        this.removeButton=page.locator("button[class='btn-remove']");
        this.continurButton=page.locator("a[class='btn-continue']");
        this.title=page.locator("span[class='tta-brand-title']");
    }

    async open():Promise<void>{
        await this.goto(CartPage.PATH);
    }

    async clickContinue():Promise<void>{
        await this.el.click(this.checkoutButton);
    }

    async assertion():Promise<void>{
        await expect(this.title).toHaveText("TTACart");
    }
}