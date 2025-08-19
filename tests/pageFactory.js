import {test as base,expect} from "@playwright/test"
import { SignupPage } from "../pages/signup";
import { FormPage } from "../pages/form"
export const test = base.extend({
  signUpPage: async ({ page }, use) => {
    await use(new SignupPage(page));
  },
  formPage: async ({page},use)=>{
    await use(new FormPage(page))
  }
});