/// <reference types="cypress" />

const { usuario, senha } = require('../fixtures/perfil.json')
const { profilePage } = require("../support/page_objects/profile.page")
const { homePage } = require("../support/page_objects/home.page.js");

describe('Teste de Autenticação', () => {

  before(() => {
    // cy.setCookie('ebacStoreVersion', 'v2', { domain: 'lojaebac.ebaconline.art.br' })
  })

  beforeEach(() => {
    cy.task('tabNavigation', { user: usuario, pass: senha })
    // cy.visit('/')
    // cy.login(email, senha)
  })

  it('deve fazer o login com sucesso', () => {
    cy.visit('/')
    homePage.openMenu('Account')
    profilePage.customerName().should('have.text', 'Atreus Levy')
  })

  afterEach(() => {

  })

  after(() => {

  })
})