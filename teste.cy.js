describe('funcionalidades de cadastro', () => {

  beforeEach(() => {
  cy.visit('/');
});

  // TESTE 1 — Carregamento inicial
  it('Verifica se a página carrega e exibe os elementos principais', () => {
    cy.get('#name').should('be.visible');
    cy.get('#email').should('be.visible');
    cy.get('#password').should('be.visible');

    // botão enviar (não tem ID → pegamos pelo tipo)
    cy.get('#send').should('be.visible');
    cy.get('#clear-list').should('be.visible');
  });

  // TESTE 2 — Validação de campos obrigatórios
  it('Exibe erro ao tentar enviar sem preencher os campos', () => {
    cy.get('#send').click();
    cy.contains("Por favor, preencha todos os campos.");
  });

  // TESTE 3 — Cadastro bem-sucedido
  it('cadastrar um novo usuário', () => {
    cy.get('#name').type('Maria');
    cy.get('#email').type('maria@email.com');
    cy.get('#password').type('123456');

    cy.get('#send').click();

    cy.get('#user-list')
      .should('contain', 'Maria')
      .and('contain', 'maria@email.com');
  });

  // TESTE 4 — Evitar duplicados
  it('Não permite cadastrar nome e email repetidos', () => {
    const nome = 'Joao';
    const email = 'joao@email.com';

    // cadastro 1
    cy.get('#name').type(nome);
    cy.get('#email').type(email);
    cy.get('#password').type('123123');
    cy.get('button[type="submit"]').click();

    // cadastro 2 (duplicado)
    cy.get('#name').type(nome);
    cy.get('#email').type(email);
    cy.get('#password').type('123123');
    cy.get('button[type="submit"]').click();

    // Verifica se aparece apenas 1 vez na lista
    cy.get('#user-list li').contains(nome).should('have.length', 1);
  });

  // TESTE 5 — Limpar lista de cadastros
  it('Limpa a lista de cadastros', () => {
  // cadastrar algo
  cy.get('#name').type('Teste');
  cy.get('#email').type('teste@teste.com');
  cy.get('#password').type('123456');
  cy.get('button[type="submit"]').click();

  // Clicar no botão de limpar
  cy.get('#clear-list').click();

  // Verificar lista vazia
  cy.get('#user-list').children().should('have.length', 0);
 });

}); 