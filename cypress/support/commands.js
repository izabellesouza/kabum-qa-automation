Cypress.Commands.add('buscarProduto', (produto) => {
    cy.get('#inputBusca')
        .should('be.visible')
        .click()

    cy.get('#inputBusca')
        .clear()
        .type(produto)

    cy.get('#inputBusca')
        .should('have.value', produto)

    cy.get('#inputBusca')
        .type('{enter}')
})