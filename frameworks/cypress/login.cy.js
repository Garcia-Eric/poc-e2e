describe('Login no SauceDemo com Cypress', () => {
  it('Deve fazer login com sucesso', () => {
    cy.task('startMonitoring');
    
    cy.visit('https://www.saucedemo.com');
    
    // Preencher credenciais
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    
    // Clicar no botão de login
    cy.get('#login-button').click();
    
    // Verificar se chegou na página de produtos
    cy.get('.inventory_list').should('be.visible');
    cy.url().should('include', 'inventory.html');
    
    // Exibir métricas
    cy.task('getMetrics');
  });
});
