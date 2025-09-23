/// <reference types="cypress" />

const { compra } = require("../fixtures/compra.json");
const { email, senha } = require("../fixtures/data.json");
const { cartPage } = require("../support/pages/cart.page");


describe('Testes de API para o Carrinho de Compras', () => {

  // Antes de cada teste, defina o cookie e intercepte as requisições
  before(() => {
    // Configura o cookie necessário para o site
    cy.setCookie('ebacStoreVersion', 'v2', {domain: 'lojaebac.ebaconline.art.br'});
    });

    beforeEach(() => {
      cy.login(email, senha)
      cy.visit("/")
    });

    it.only('teste do carrinho', () => {
      cy.intercept('GET', '**/camiseta-bonita.jpg', {fixture: 'camiseta-teste.jpg'}).as('bonita')
      cy.intercept('PUT', '**/public/updateCart', {fixture: 'updateCart.json'}).as('update')
      cartPage.searchBar()
      cartPage.chooseProduct()
      cartPage.addCart()
      cartPage.removeCart()

      cartPage.products().each(product =>{
      let price = product.find('[data-testid="price"]').text()
      expect(price).to.contain('R$')
      })
    });

      it('erro de teste do carrinho', () => {
      cy.intercept('GET', '**/camiseta-bonita.jpg', {statusCode: 500}).as('bonitaErro')
      cy.intercept('PUT', '**/public/updateCart', {statusCode: 500}).as('updateErro')
      cartPage.searchBar()
      cartPage.chooseProduct()
      cartPage.addCart()
      cartPage.removeCart()
    });
});