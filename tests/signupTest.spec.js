import { test,expect } from "./pageFactory"
test('signupTest',async({signUpPage,formPage})=>{
    
    await signUpPage.launchBrowser()
    await signUpPage.enterEmail('something@gmail.com')
    await signUpPage.clickSignUpBtn()
    

    await formPage.enterFirstName('Abhinav')
    await formPage.enterLastName('Singh')
    await formPage.enterEmail('something@gmail.com')
    await formPage.enterAddress('abc/gurugram')
    await formPage.chooseMale()
    await formPage.chooseCricketHobbie()
    await formPage.enterPhone('70544894568')
    await formPage.chooseMovieHobbie()
    
    await formPage.selectCountry()
    // await formPage.chooseEnglishLanguage()
    await formPage.selectSkill('Android')
    await formPage.selectDob('2004','October','16')
    await formPage.enterPassword('abcd')
    await formPage.cnfrmPassword('abcd')
    await formPage.chooseFile('Screenshot 2025-06-17 151208.png')
    await formPage.clickOnSubmitBtn()
})