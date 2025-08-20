// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

import './actions'

// cypress/support/commands.js

Cypress.Commands.add('preCadastro', (email, senha, nome, sobrenome) => {
    cy.get('#reg_email').type(email);
    cy.get('#reg_password').type(senha);
    cy.get(':nth-child(4) > .button').click();
    cy.get('.woocommerce-MyAccount-navigation-link--edit-account > a').click();
    cy.get('#account_first_name').type(nome);
    cy.get('#account_last_name').type(sobrenome);
    cy.get('.woocommerce-Button').click();
});

// cypress/support/commands.js

// ... outros comandos existentes (como preCadastro) ...

Cypress.Commands.add('finalizarCompra', (dadosEndereco, termosAceitos = true) => {
    cy.get('#billing_address_1').clear().type(dadosEndereco.endereco);
    cy.get('#billing_city').clear().type(dadosEndereco.cidade);
    cy.get('#billing_postcode').clear().type(dadosEndereco.cep);
    cy.get('#billing_phone').clear().type(dadosEndereco.telefone);
    cy.get('#select2-billing_state-container').click();
    cy.get('.select2-search__field').type(dadosEndereco.estadoAbv + '{enter}'); // Use sigla do estado e {enter}
    // ou .contains(dadosEndereco.estadoNome).click()

    if (dadosEndereco.nome && dadosEndereco.sobrenome && dadosEndereco.email) {
        cy.get('#billing_first_name').clear().type(dadosEndereco.nome);
        cy.get('#billing_last_name').clear().type(dadosEndereco.sobrenome);
        cy.get('#billing_email').clear().type(dadosEndereco.email);
    }

    if (termosAceitos) {
        cy.get('#terms').click();
    }
    cy.get('#place_order').click();
});

// ... Seus comandos addProdutoAoCarrinho e validarMensagemSucessoCompra também devem estar aqui.
// Se eles já estão em 'cypress/support/actions/checkout.actions.js' e você tem um
// import './actions/checkout.actions' em commands.js, eles já estão integrados.