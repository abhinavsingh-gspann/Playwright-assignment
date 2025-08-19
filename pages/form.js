export class FormPage{
    constructor(page){
        this.page = page
        this.firstNameTxtFieldLoc = page.getByRole('textbox', { name: 'First Name' })
        this.lastNameTxtFieldLoc = page.getByRole('textbox', { name: 'Last Name' })
        this.addressTxtFieldLoc = page.locator('textarea')
        this.emailAddressTxtField = page.locator('input[type="email"]')
        this.phoneNumberLoc = page.locator('input[type="tel"]')
        this.maleFieldLoc = page.getByRole('radio', { name: 'Male', exact: true })
        this.cricketBoxLoc = page.locator('#checkbox1')
        this.moviesBoxLoc = page.locator('#checkbox2')
        this.languageBoxLoc=page.locator('#msdd')
        this.firstLanguageLoc=page.getByText('English')
        this.countryFieldLoc=page.locator('b')
        this.countrySelectLoc=page.getByRole('treeitem', { name: 'India' })
        
        this.skillsLoc = page.locator('#Skills')
        
        this.yearLoc = page.locator('#yearbox')
        this.monthLoc = page.locator('#basicBootstrapForm div').filter({ hasText: 'Date Of Birth year' }).getByRole('combobox').nth(1)
        this.dateLoc = page.locator('#daybox')
        this.passwordLoc = page.locator('#firstpassword')
        this.cnfrmPasswordLoc = page.locator('#secondpassword')
        this.chooseFileLoc = page.getByRole('button', { name: 'Choose File' })
        this.submitBtnLoc = page.getByRole('button', { name: 'Submit' })

    }

    async enterFirstName(fname){
        await this.firstNameTxtFieldLoc.fill(fname)
    }
    async enterLastName(lname){
        await this.lastNameTxtFieldLoc.fill(lname)

    }
    async enterEmail(email){
        await this.emailAddressTxtField.fill(email)
    }

    async enterAddress(address){
        await this.addressTxtFieldLoc.fill(address)
    }
     async enterPhone(phone){
        await this.phoneNumberLoc.fill(phone)
    }
     async chooseMale(){
        await this.maleFieldLoc.check();
    }

    async chooseCricketHobbie(){
        await this.cricketBoxLoc.check()
    }

    async chooseMovieHobbie(){
        await this.moviesBoxLoc.check()
    }

    async chooseEnglishLanguage(){
        await this.languageBoxLoc.click()
        await this.firstLanguageLoc.click()
    }

    async selectSkill(skill){
        await this.skillsLoc.selectOption(skill)
    }

    async selectCountry(){
        await this.countryFieldLoc.click()
        await this.countrySelectLoc.click()
    }
    async selectDob(year,month,date){
        await this.yearLoc.selectOption(year)
        await this.monthLoc.selectOption(month)
        await this.dateLoc.selectOption(date)
    }
    async enterPassword(pwd){
        await this.passwordLoc.fill(pwd)
    }
    async cnfrmPassword(pwd){
        await this.cnfrmPasswordLoc.fill(pwd)
    }

    async chooseFile(file){
        await this.chooseFileLoc.setInputFiles('resources/image.png')
    }

    async clickOnSubmitBtn(){
        await this.submitBtnLoc.click()
    }





}