/// <reference types="cypress" />

export const cartPage = {

    openMenu(menu){
        return cy.get(`[href="/Tab/${menu}"]`).click()
    },
    searchBar(){
        cy.get('[href="/Tab/Browse"]').click()
    },
    chooseProduct(){
        cy.get(':nth-child(2) > .r-18u37iz > :nth-child(1) > [data-testid="productDetails"]').click()
    },
    addCart(){
        cy.get('[data-testid="addToCart"]').click()
    },
    removeCart(){
        cy.get('[data-testid="remove"]').click()
    },
    products(){
    return cy.get('[data-testid="browse-product-list"] [data-testid="productDetails"]')
    },
}
