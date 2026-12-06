
describe('F02 - Carrinho de compras', () => {

    const produto = {
        id: '97092',
        nome: 'Mouse Gamer Sem Fio Logitech G305',
        url: '/produto/97092/mouse-gamer-sem-fio-logitech-g305-lightspeed-12000-dpi-6-botoes-preto-910-005281'
    }

    const seletores = {
        quantidade: `#quantity-${produto.id}`,
        preco: `#precoBoletoOuPix-${produto.id}`,
        remover: `#remove-button-${produto.id}`,
        aumentar: 'button[aria-label="Aumentar quantidade em um"]',
        removerTodos: '#removerTodosProdutos'
    }

    function converterParaCentavos(valor) {
        return Number(valor.replace(/\D/g, ''))
    }

    function removerProduto() {
        cy.get(seletores.remover)
            .should('be.visible')
            .click()

        cy.contains('Remover Produto')
            .should('be.visible')

        cy.contains('button', /^Sim$/)
            .should('be.visible')
            .click()
    }

    // Preparação antes de cada teste
    beforeEach(() => {
        cy.visit(produto.url)

        cy.contains('button', /Comprar agora/i)
            .should('be.visible')
            .click()

        cy.location('pathname')
            .should('include', '/carrinho')

        cy.get(seletores.quantidade)
            .should('have.value', '1')
    })

    // Limpeza do carrinho após cada teste
    afterEach(() => {
        cy.visit('/carrinho')

        cy.contains(/Remover todos|Seu carrinho está vazio\./)
            .should('be.visible')
            .then(($elemento) => {
                if ($elemento.text().includes('Remover todos')) {

                    cy.get(seletores.removerTodos)
                        .should('be.visible')
                        .click()

                    cy.contains('button', /^Sim$/)
                        .should('be.visible')
                        .click()
                }
            })

        cy.contains('Seu carrinho está vazio.')
            .should('be.visible')
    })

    context('Inclusão de produtos', () => {

        it('CT06 - Deve adicionar um produto ao carrinho', () => {
            cy.contains(produto.nome)
                .should('be.visible')

            cy.get(seletores.quantidade)
                .should('have.value', '1')
        })

    })

    context('Quantidade e valores', () => {

        it('CT07 - Deve aumentar a quantidade do produto', () => {
            cy.get(seletores.aumentar)
                .should('be.visible')
                .and('be.enabled')
                .click()

            cy.get(seletores.quantidade)
                .should('have.value', '2')
        })

        it('CT08 - Deve atualizar corretamente o subtotal no Pix', () => {
            cy.get(seletores.preco)
                .should('be.visible')
                .invoke('text')
                .then((valorInicial) => {

                    const precoUnitario =
                        converterParaCentavos(valorInicial)

                    expect(precoUnitario).to.be.greaterThan(0)

                    cy.get(seletores.aumentar)
                        .should('be.visible')
                        .and('be.enabled')
                        .click()

                    cy.get(seletores.quantidade)
                        .should('have.value', '2')

                    cy.get(seletores.preco)
                        .should(($preco) => {

                            const subtotal =
                                converterParaCentavos($preco.text())

                            expect(subtotal).to.equal(precoUnitario * 2)
                        })

                })
        })

    })

    context('Remoção de produtos', () => {

        it('CT09 - Deve remover o produto do carrinho', () => {
            removerProduto()

            cy.get(seletores.quantidade)
                .should('not.exist')

            cy.get(seletores.remover)
                .should('not.exist')
        })

        it('CT10 - Deve informar que o carrinho está vazio', () => {
            removerProduto()

            cy.contains('Seu carrinho está vazio.')
                .should('be.visible')
        })

    })

})
