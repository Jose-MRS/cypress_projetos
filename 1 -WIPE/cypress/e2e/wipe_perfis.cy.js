
describe('Perfis', () => {
    beforeEach(() => {
        cy.visit('https://wipe.dockingideas.me/login');
        cy.fixture('dados_sensiveis').as('dadosLogin');
    });

    // Realiza a autenticação e acessa o gerenciamento de perfis.
    const acessarGerenciamentoPerfis = () => {
        cy.get('@dadosLogin').then((dados) => {
            cy.login(dados.credenciaisValidas);
            cy.get(':nth-child(3) > .nav-link').click();
            cy.get('[routerlink="/perfis-cadastro"]').click();
        });
    };

    // Verifica a criação de um novo perfil por meio da resposta HTTP da API.
    it('Cadastrar novo perfil com dados válidos', () => {
        acessarGerenciamentoPerfis();

        cy.nomePerfilAleatorio().then((nome) => {
            cy.criarPerfil(nome).then((resposta) => {
                expect(resposta.statusCode).to.be.oneOf([200, 201]);
                cy.log(`Perfil criado: ${nome}`);
            });
        });
    });

    // Verifica se o sistema impede o cadastro de perfis com nomes duplicados.
    it('Impedir cadastro de perfil com nome já existente', () => {
        acessarGerenciamentoPerfis();

        cy.nomePerfilAleatorio().then((nome) => {
            cy.criarPerfil(nome).then((resposta) => {
                expect(resposta.statusCode).to.be.oneOf([200, 201]);

                cy.criarPerfil(nome).then((duplicado) => {
                    expect(duplicado.statusCode).to.be.oneOf([400, 409, 422]);
                    cy.log(`Cadastro duplicado impedido: ${nome}`);
                });
            });
        });
    });

    // Verifica a atualização dos dados de um perfil existente por meio da API.
    it('Editar perfil cadastrado', () => {
        acessarGerenciamentoPerfis();

        cy.nomePerfilAleatorio().then((nome) => {
            cy.criarPerfil(nome).then((resposta) => {
                expect(resposta.statusCode).to.be.oneOf([200, 201]);

                const novoNome = `${nome} (alterado)`;

                cy.editarPerfil(novoNome).then((edicao) => {
                    expect(edicao.statusCode).to.be.oneOf([200, 201, 204]);
                    cy.log(`Perfil atualizado: ${novoNome}`);
                });
            });
        });
    });

    // Verifica a exclusão de um perfil sem vínculos com usuários.
    it('Excluir perfil sem vínculos associados', () => {
        acessarGerenciamentoPerfis();

        cy.excluirPerfil().then((exclusao) => {
            expect(exclusao.statusCode).to.be.oneOf([200, 204]);
            cy.log('Exclusão do perfil realizada com sucesso');
        });
    });

    // Verifica se o sistema impede a exclusão de perfis vinculados a usuários cadastrados.
    it('Impedir exclusão de perfil vinculado a usuário cadastrado', () => {
        acessarGerenciamentoPerfis();

        cy.excluirPerfilvinculado().then((exclusao) => {
            expect(exclusao.statusCode).to.be.oneOf([400, 409, 422]);
            cy.log('Exclusão impedida: perfil possui vínculo com usuário cadastrado');
        });
    });
});


