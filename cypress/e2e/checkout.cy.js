/// <reference types="cypress" />
import { faker } from '@faker-js/faker';
import produtosPage from '../support/page_objects/produtos.page.js'; // Importe produtosPage

let dadosLogin;

describe('Funcionalidade: Fluxo de Compra Completo (Checkout)', () => {

    before(() => {
        cy.fixture('perfil').then(perfil => {
            dadosLogin = perfil;
        });
    });

    beforeEach(() => {
        cy.visit('minha-conta');
        cy.get('#username').type(dadosLogin.usuario);
        cy.get('#password').type(dadosLogin.senha);
        cy.get('.woocommerce-form > .button').click();
        cy.get('.page-title').should('contain', 'Minha conta');
    });

    it('Deve fazer um pedido na loja Ebac Shop de ponta a ponta', () => {
        cy.fixture('produtos').then(dadosProdutos => {
            // Adicionando múltiplos produtos usando o Page Object produtosPage
            produtosPage.buscarProduto(dadosProdutos[1].nomeProduto);
            produtosPage.addProdutoCarrinho(
                dadosProdutos[1].tamanho,
                dadosProdutos[1].cor,
                dadosProdutos[1].quantidade
            );
            cy.get('.woocommerce-message > .button', { timeout: 10000 }).click() // Voltar ou ir para o carrinho

            produtosPage.buscarProduto(dadosProdutos[2].nomeProduto);
            produtosPage.addProdutoCarrinho(
                dadosProdutos[2].tamanho,
                dadosProdutos[2].cor,
                dadosProdutos[2].quantidade
            );
            cy.get('.woocommerce-message > .button', { timeout: 10000 }).click()

            produtosPage.buscarProduto(dadosProdutos[3].nomeProduto);
            produtosPage.addProdutoCarrinho(
                dadosProdutos[3].tamanho,
                dadosProdutos[3].cor,
                dadosProdutos[3].quantidade
            );
            cy.get('.woocommerce-message > .button', { timeout: 10000 }).click()

            produtosPage.buscarProduto(dadosProdutos[0].nomeProduto);
            produtosPage.addProdutoCarrinho(
                dadosProdutos[0].tamanho,
                dadosProdutos[0].cor,
                dadosProdutos[0].quantidade
            );

            cy.get('.woocommerce-message > .button', { timeout: 10000 }).click(); // Ir para o carrinho após o último produto

            // Clica no botão de checkout na página do carrinho
            cy.get('.checkout-button').first().click();

            // Carrega os dados de endereço do fixture
            cy.fixture('endereco').then(dadosEndereco => {
                // Chama o novo comando customizado 'finalizarCompra'
                // Certifique-se de que seu fixture 'endereco.json' tenha 'estadoAbv'
                cy.finalizarCompra({
                    nome: dadosEndereco.nome, // Se precisar preencher nome/sobrenome/email novamente
                    sobrenome: dadosEndereco.sobrenome,
                    email: dadosLogin.usuario, // Usa o email do usuário logado
                    endereco: dadosEndereco.endereco,
                    cidade: dadosEndereco.cidade,
                    cep: dadosEndereco.cep,
                    telefone: dadosEndereco.telefone,
                    estadoAbv: dadosEndereco.estadoAbv // Ex: "BA"
                });

                // Valida a mensagem de sucesso da compra
                cy.get('.woocommerce-notice', { timeout: 10000 }).should('contain', 'Obrigado. Seu pedido foi recebido.');
            });
        });
    });
});