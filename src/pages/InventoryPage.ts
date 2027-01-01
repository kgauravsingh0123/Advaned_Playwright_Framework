import {expect,Locator,Page} from "@playwright/test";
import { BasePage } from "./BasePage";

export class InventoryPage extends BasePage{
    static readonly PATH="https://app.thetestingacademy.com/playwright/ttacart/inventory";

    private readonly title:Locator;
    private readonly sortDropdown:Locator;
    private readonly item1:Locator;
    private readonly item2:Locator;
    private readonly itemNames:Locator;
    private readonly itemPrices:Locator;
    private readonly cartLink:Locator;
    private readonly cartBadge:Locator;

    constructor(page:Page){
        super(page,'InventoryPage');
        this.title=page.locator("[data-test='title']");
        this.sortDropdown=page.locator("[data-test='product-sort-container']");
        this.item1=page.locator("[data-test='add-to-cart-test-allthethings-tshirt-red']");
        this.item2=page.locator("[data-test='add-to-cart-tta-practice-backpack']");
        this.itemNames=page.locator("[data-test='inventory-item-name']");
        this.itemPrices=page.locator("[data-test='inventory-item-price']");
        this.cartLink=page.locator("a#shopping_cart_container.cart-btn");
        this.cartBadge=page.locator("[data-test='shopping-cart-badge']");
    }
     
    async open():Promise<void>{
        await this.goto(InventoryPage.PATH);
    

    }

    async assertLoaded():Promise<void>{
        await expect(this.title).toHaveText("Products");
    }

    async selecItem():Promise<void>{
              await this.el.click(this.item1);
              await this.el.click(this.item2);
              await this.el.click(this.cartLink);
    }



}