describe('F01 - Busca de produtos', () => {

    beforeEach(() => {
        cy.visit('/')
    })

    context('Busca por produtos existentes', () => {

        it('CT01 - Deve buscar produtos por palavra-chave', () => {
            cy.buscarProduto('SSD')

            cy.location('pathname').should('include', '/hardware/ssd')

            cy.get('a[href*="/produto/"]')
                .should('have.length.greaterThan', 0)
        })

        it('CT03 - Deve buscar produtos por marca', () => {
            cy.buscarProduto('Logitech')

            cy.url().should('match', /logitech/i)

            cy.contains('a[href*="/produto/"]', /Logitech/i)
                .should('be.visible')
        })

        it('CT04 - Deve acessar os detalhes de um produto', () => {
            cy.buscarProduto('Logitech')

            cy.contains('a[href*="/produto/"]', /Logitech/i)
                .should('be.visible')
                .click()

            cy.location('pathname').should('include', '/produto/')

            cy.contains('Comprar agora').should('be.visible')
        })

    })

    context('Busca por produto inexistente', () => {

        it('CT02 - Deve informar a ausência de resultados', () => {
            cy.buscarProduto('xyzproduto987654321')

            cy.contains(
                'Lamentamos, nenhum produto encontrado com esse critério de pesquisa.'
            ).should('be.visible')
        })

    })

    context('Busca por categoria', () => {

        it('CT05 - Deve direcionar para a categoria de notebooks', () => {
            cy.buscarProduto('notebook')

            cy.location('pathname')
                .should('include', '/computadores/notebooks')

            cy.get('a[href*="/produto/"]')
                .should('have.length.greaterThan', 0)
        })

    })

})