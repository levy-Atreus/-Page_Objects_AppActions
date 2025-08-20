import { homePage } from "../page_objects/home.page"
import { loginPage } from '../page_objects'

Cypress.Commands.add('login', (email, senha) => {
    homePage.openMenu('Account')
    loginPage.login(email, senha)
    homePage.openMenu('Account')
})
