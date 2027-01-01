import {expect,Locator,Page} from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage{
    static readonly PATH="https://app.thetestingacademy.com/playwright/ttacart/";

    private readonly usernameInput:Locator;
    private readonly passwordInput:Locator;
    private readonly loginButton:Locator;
    private readonly errorBox:Locator;
    private readonly loginCredentialsHint:Locator;

    constructor(page:Page){
        super(page,'LoginPage');
        this.usernameInput=page.getByRole('textbox',{name:"Username"});
        this.passwordInput=page.getByRole("textbox",{name:"Password"});;
        this.loginButton=page.getByRole("button",{name:"Login"});
        this.errorBox=page.locator('[data-test="error"]');
        this.loginCredentialsHint=page.locator('[data-test="login-credentials"]');
    }

    async open():Promise<void>{
        await this.goto(LoginPage.PATH);
    }

    async loginAs(username:string,password:string):Promise<void>{
        await this.el.fill(this.usernameInput,username);
        await this.el.fill(this.passwordInput,password);
        await this.el.click(this.loginButton);

    }
}