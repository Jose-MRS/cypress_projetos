describe('Login', () => {

  beforeEach(() => {
    cy.visit('https://wipe.dockingideas.me/login');
    cy.fixture('dados_sensiveis').as('dadosLogin');
  })

   it('Criação de um novo perfil', () => {
    cy.get('@dadosLogin').then((dados) => {
      cy.login(dados.credenciaisValidas);
      cy.wait(2000);
      cy.url().should('include','/home');
      cy.get(':nth-child(3) > .nav-link').click();
      cy.wait(2000);
      cy.get('[routerlink="/perfis-cadastro"]').click();
      cy.get('.btn-primary').click();
      cy.get(':nth-child(2) > .ng-untouched').type('Perfil Teste');
    })
  })


})