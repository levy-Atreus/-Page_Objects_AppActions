/// <reference types="cypress"/>
import { faker } from '@faker-js/faker';
import { cadastroPage } from '../support/page_objects/cadastro.page.js'; // Importe o Page Object

describe('Funcionalidade: Cadastro de Conta', () => {

  beforeEach(() => {
    cy.visit('minha-conta');
  });

  it('Deve completar o cadastro com sucesso - usando Page Objects', () => {
    const nome = faker.person.firstName();
    const email = faker.internet.email(nome);
    const sobrenome = faker.person.lastName();

    // Usando o Page Object para as ações de cadastro
    cadastroPage.cadastrar(email, '123'); // Supondo que a senha seja 123
    cy.get('.woocommerce-MyAccount-content > :nth-child(2)').should('exist'); // Verificação inicial

    // Usando o Page Object para preencher e salvar os detalhes da conta
    cadastroPage.preencherDetalhesConta(nome, sobrenome);
    cadastroPage.successMessage.should('contain', 'Detalhes da conta modificados com sucesso');
  });

  // ... seu segundo teste com comando customizado
});