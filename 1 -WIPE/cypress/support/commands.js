Cypress.Commands.add('login', ({ email, senha }) => {
  cy.get('[name="email"]').type(email)
  cy.get('[name="senha"]').type(senha)
  cy.get('.btn-entrar > span').click()
})


// Realiza o cadastro do perfil e captura a resposta HTTP da API.
Cypress.Commands.add('criarPerfil', (nomePerfil) => {
    cy.intercept('POST', '**/api/Profile').as('criarPerfilAPI');

    // Preenche os dados e seleciona as permissões do perfil.
    cy.get('.btn-primary').click();
    cy.get(':nth-child(2) > .ng-untouched').type(nomePerfil);
    cy.get('.main-card > :nth-child(3) > .ng-untouched').type('Descrição do Perfil de Teste');

    for (let i = 1; i <= 8; i++) {
        cy.get(`:nth-child(${i}) > :nth-child(2) > .cb-custom`).click();
    }

    // Envia o cadastro e retorna a resposta da API.
    cy.get('.btn-confirm').click();
    return cy.wait('@criarPerfilAPI').then(({ response }) => response);
});

// Gera um nome diferente a cada execução para evitar conflitos.
Cypress.Commands.add('nomePerfilAleatorio', () =>
    `Perfil de Teste ${Date.now()}-${Math.floor(Math.random() * 1000)}`
);





 // Edita um perfil existente e captura a resposta da API.



Cypress.Commands.add('editarPerfil', (novoNome) => {
    cy.wait(1000); // Aguarda a transição da tela de edição.
    cy.get(':nth-child(4) > .acoes-col > [title="Editar"] > svg > path').click();
    // Altera as permissões do perfil.
    for (let i = 1; i <= 4; i++) {
        cy.get(`:nth-child(${i}) > :nth-child(2) > .cb-custom`).click();
    }

    // Atualiza a descrição e o nome do perfil.
    cy.get('input[placeholder="Insira uma breve descrição das atribuições deste perfil"]')
        .clear().type('Alterando o perfil de teste');

    cy.get('input[placeholder="Insira o nome para este perfil de acesso"]')
        .clear().type(novoNome);

    // Captura a resposta HTTP ao salvar as alterações.
    cy.intercept('**/api/Profile*').as('editarPerfilAPI');
    cy.get('.btn-confirm').click();
   
    return cy.wait('@editarPerfilAPI').then(({ response }) => response);
});




// Exclui um perfil existente e captura a resposta da API.


Cypress.Commands.add('excluirPerfil', () => {
    cy.wait(1000); // Aguarda a tela carregar.

    // Intercepta especificamente a requisição DELETE.
    cy.intercept('DELETE', '**/api/Profile/*').as('excluirPerfilAPI');

    cy.get(':nth-child(4) > .acoes-col > .delete > svg > path').click();
    cy.get('.btn-confirm').click();

    // Captura a resposta HTTP da exclusão.
    return cy.wait('@excluirPerfilAPI').then(({ response }) => {
        return response;
    });
});

Cypress.Commands.add('excluirPerfilvinculado', () => {
    cy.wait(1000); // Aguarda a tela carregar.

    // Intercepta especificamente a requisição DELETE.
    cy.intercept('DELETE', '**/api/Profile/*').as('excluirPerfilAPI');

    cy.get(':nth-child(1) > .acoes-col > .delete > svg > path').click();
    cy.get('.btn-confirm').click();

    // Captura a resposta HTTP da exclusão.
    return cy.wait('@excluirPerfilAPI').then(({ response }) => {
        return response;
    });
});

