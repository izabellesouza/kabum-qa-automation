describe('KaBuM! - Prova de conceito', () => {

  context('Acesso ao e-commerce', () => {

    it('Deve acessar a página inicial do KaBuM!', () => {
      cy.visit('https://www.kabum.com.br/')

      cy.title().should('include', 'KaBuM')
    })

  })

  context('Busca de produtos', () => {

    it('Deve realizar uma busca por notebook', () => {
      cy.visit('https://www.kabum.com.br/')

      cy.get('#inputBusca')
        .should('be.visible')
        .click()

      cy.get('#inputBusca')
        .type('notebook')

      cy.get('#inputBusca')
        .should('have.value', 'notebook')

      cy.get('#inputBusca')
        .type('{enter}')

      cy.url().should('include', 'notebook')
    })

  })

})