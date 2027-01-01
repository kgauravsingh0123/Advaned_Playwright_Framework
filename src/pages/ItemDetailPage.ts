import {expect,Locator,Page} from "@playwright/test";
import { BasePage } from "./BasePage";

export class ItemDetailPage extends BasePage{
    static readonly PATH="https://app.thetestingacademy.com/playwright/ttacart/inventory-item";
    
    private readonly itemName:Locator;
    private readonly itemPrice:Locator;
    private readonly addButton:Locator;
    private readonly removeButton:Locator;
    private readonly backButton:Locator;

    constructor(page:Page){
        super(page,"ItemDetailPage");
        this.itemName=page.locator('[data-test="inventory-item-name"]');
        this.itemPrice=page.locator('[data-test="inventory-item-price"]');
        this.addButton=page.locator('[data-test="add-to-cart"]');
        this.removeButton=page.locator('[data-test="remove"]');
        this.backButton=page.locator('[data-test="back-to-products"]');
    }

    async addToCart():Promise<void>{
        await this.el.click(this.addButton);
    }

    async removeFromCart():Promise<void>{
        await this.el.click(this.removeButton);
    }
    

}