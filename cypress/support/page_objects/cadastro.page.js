class CadastroPage {
  get emailField() { return cy.get('#reg_email'); }
  get passwordField() { return cy.get('#reg_password'); }
  get registerButton() { return cy.get(':nth-child(4) > .button'); } // Ou um seletor mais robusto, se possível

  // Elementos pós-cadastro para editar conta
  get editAccountLink() { return cy.get('.woocommerce-MyAccount-navigation-link--edit-account > a'); }
  get firstNameField() { return cy.get('#account_first_name'); }
  get lastNameField() { return cy.get('#account_last_name'); }
  get saveChangesButton() { return cy.get('.woocommerce-Button'); }
  get successMessage() { return cy.get('.woocommerce-message'); }

  // Métodos de ação
  cadastrar(email, senha) {
    this.emailField.type(email);
    this.passwordField.type(senha);
    this.registerButton.click();
  }

  preencherDetalhesConta(nome, sobrenome) {
    this.editAccountLink.click();
    this.firstNameField.type(nome);
    this.lastNameField.type(sobrenome);
    this.saveChangesButton.click();
  }
}

export const cadastroPage = new CadastroPage();