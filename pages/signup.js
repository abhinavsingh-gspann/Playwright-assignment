export class SignupPage {
    constructor(page) {
        this.page = page;
        this.emailTxtFldLocator = page.locator('#email');
        this.signupBtnLocator = page.locator('#enterimg');
    }

    async launchBrowser() {
        await this.page.goto('https://demo.automationtesting.in/');
        //  await this.page.waitForLoadState('load');
    }

    async enterEmail(email) {
        await this.emailTxtFldLocator.fill(email);
    }

    async clickSignUpBtn() {
        await this.signupBtnLocator.click();
    }
}
