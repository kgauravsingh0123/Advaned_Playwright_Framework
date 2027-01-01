import {Page,Locator,expect} from "@playwright/test";
import { BasePage } from "./BasePage";

export type flex=string | Locator;

export class CheckoutTwo extends BasePage{
    protected readonly page:Page;
    private readonly finishBtn:Locator;
    private readonly title:Locator;

    constructor(page:Page){
        super(page,'checkout two');
        this.page=page;
        this.finishBtn=page.locator("[data-test='finish']");
        this.title=page.locator("[data-test='title']");

    }

    async finishing():Promise<void>{
        await this.el.click(this.finishBtn);

    }

    async asserting():Promise<void>{
        await expect(this.title).toHaveText("Checkout: Overview");
    }
}