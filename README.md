
# KaBuM! — Automação de Testes E2E com Cypress

## Sobre o projeto

Projeto desenvolvido individualmente para a avaliação VA02
da disciplina de Qualidade de Software do curso de Ciência
da Computação do UNIESP.

O projeto tem como objetivo aplicar técnicas de automação
de testes funcionais, considerando regras de negócio,
planejamento de cenários, rastreabilidade e boas práticas
de desenvolvimento de testes automatizados.

## Sistema alvo

- Sistema: KaBuM!
- URL: https://www.kabum.com.br/
- Segmento: E-commerce de tecnologia

## Tecnologias utilizadas

- JavaScript
- Cypress 16.5.0
- Mocha
- Node.js 24.14.0
- NPM
- Google Chrome
- Visual Studio Code
- Git e GitHub

## Escopo da automação

O projeto contempla duas funcionalidades:

- F01 - Busca de produtos.
- F02 - Carrinho de compras.

Foram desenvolvidos 10 casos de teste, distribuídos
entre as duas funcionalidades.

Não fazem parte do escopo a autenticação, o cadastro
de clientes, a finalização de compras, os pagamentos
e os testes de carga.

## Regras de negócio

| ID | Regra de negócio |
|---|---|
| RN01 | Permitir a pesquisa de produtos por palavras-chave. |
| RN02 | Direcionar para a categoria correspondente, quando aplicável. |
| RN03 | Informar quando nenhum produto for encontrado. |
| RN04 | Permitir o acesso aos detalhes de um produto. |
| RN05 | Permitir adicionar produtos disponíveis ao carrinho. |
| RN06 | Permitir alterar a quantidade de um produto. |
| RN07 | Atualizar o subtotal conforme a quantidade e a modalidade de pagamento. |
| RN08 | Permitir remover produtos mediante confirmação. |
| RN09 | Informar quando o carrinho estiver vazio. |

A documentação detalhada está disponível em
[Regras de negócio](docs/regras-de-negocio.md).

## Mapeamento dos casos de teste

### F01 - Busca de produtos

| ID | Regra | Cenário | Resultado esperado |
|---|---|---|---|
| CT01 | RN01 | Buscar por SSD | Exibir produtos relacionados. |
| CT02 | RN03 | Buscar produto inexistente | Informar ausência de resultados. |
| CT03 | RN01 | Buscar por Logitech | Exibir produtos relacionados à marca. |
| CT04 | RN04 | Selecionar um produto | Exibir a página de detalhes. |
| CT05 | RN02 | Buscar por notebook | Direcionar para a categoria correspondente. |

### F02 - Carrinho de compras

| ID | Regra | Cenário | Resultado esperado |
|---|---|---|---|
| CT06 | RN05 | Adicionar produto | Exibir o produto no carrinho. |
| CT07 | RN06 | Aumentar quantidade | Atualizar a quantidade para duas unidades. |
| CT08 | RN07 | Validar subtotal | Atualizar corretamente o subtotal no Pix. |
| CT09 | RN08 | Remover produto | Excluir o produto selecionado. |
| CT10 | RN09 | Validar carrinho vazio | Exibir mensagem de carrinho vazio. |

### Documentação dos cenários

- [Cenários de busca](docs/cenarios/busca.md)
- [Cenários de carrinho](docs/cenarios/carrinho.md)

## Estrutura do projeto

    kabum-qa-automation/
    ├── cypress/
    │   ├── e2e/
    │   │   ├── busca/
    │   │   │   └── busca.cy.js
    │   │   └── carrinho/
    │   │       └── carrinho.cy.js
    │   ├── fixtures/
    │   └── support/
    │       ├── commands.js
    │       └── e2e.js
    ├── docs/
    │   ├── cenarios/
    │   │   ├── busca.md
    │   │   └── carrinho.md
    │   ├── poc/
    │   │   └── kabum-poc.cy.js
    │   └── regras-de-negocio.md
    ├── .gitignore
    ├── cypress.config.js
    ├── package.json
    ├── package-lock.json
    └── README.md

## Pré-requisitos

- Node.js 24.x
- NPM
- Git
- Google Chrome

## Instalação

Após clonar o repositório, acessar a pasta do projeto
pelo terminal e instalar as dependências:

    cd kabum-qa-automation
    npm ci

## Execução dos testes

### Interface gráfica

    npm run test:open

Selecionar E2E Testing, escolher o navegador Chrome
e selecionar o arquivo de teste desejado.

### Modo headless

    npm test

Os resultados serão apresentados diretamente no terminal.

### Execução por funcionalidade

Busca de produtos:

    npx cypress run --browser chrome --spec "cypress/e2e/busca/busca.cy.js"

Carrinho de compras:

    npx cypress run --browser chrome --spec "cypress/e2e/carrinho/carrinho.cy.js"

## Boas práticas aplicadas

- Utilização do Cypress nativo com Mocha.
- Organização dos testes com describe, context e it.
- Separação entre documentação e código de automação.
- Rastreabilidade entre regras de negócio e casos de teste.
- Centralização de seletores.
- Reutilização de comandos e funções.
- Configuração de URL base.
- Utilização de asserções com retry nativo.
- Ausência de esperas fixas.
- Ausência de Cucumber e Gherkin.
- Captura dinâmica de valores monetários.
- Cálculo de valores em centavos.
- Preparação e limpeza do ambiente de teste.

## Prova de conceito

Antes do desenvolvimento da suíte definitiva, foi
realizada uma prova de conceito para verificar a
viabilidade técnica da automação.

| Modo de execução | Testes | Aprovados | Falhas | Duração |
|---|---|---|---|---|
| Interface gráfica | 2 | 2 | 0 | 1m 22s |
| Headless | 2 | 2 | 0 | 1m 21s |

O código experimental foi preservado na pasta docs/poc.

## Resultados da suíte definitiva

Os dez casos de teste foram executados com sucesso
em modo headless e pela interface gráfica do Cypress,
utilizando o navegador Google Chrome.

### Execução em modo headless

| Funcionalidade | Testes | Aprovados | Falhas | Duração |
|---|---:|---:|---:|---|
| Busca de produtos | 5 | 5 | 0 | 4m 35s |
| Carrinho de compras | 5 | 5 | 0 | 6m 07s |
| Total | 10 | 10 | 0 | 10m 42s |

### Execução pela interface gráfica

| Funcionalidade | Testes | Aprovados | Falhas | Duração |
|---|---:|---:|---:|---|
| Busca de produtos | 5 | 5 | 0 | 5m 02s |
| Carrinho de compras | 5 | 5 | 0 | 6m 48s |
| Total | 10 | 10 | 0 | 11m 50s |

### Indicadores

- Taxa de aprovação nas execuções apresentadas: 100%.
- Funcionalidades contempladas: 2.
- Regras de negócio mapeadas: 9.
- Casos de teste implementados: 10.
- Verificação de sintaxe: concluída.
- Execução em modo headless: aprovada.
- Execução pela interface gráfica: aprovada.
- Limpeza automática do carrinho: validada.

### Resiliência dos testes

Durante as primeiras execuções pela interface gráfica,
foram identificadas falhas intermitentes relacionadas
ao tempo de carregamento das páginas.

Para melhorar a estabilidade, foram realizados ajustes
no arquivo cypress.config.js:

- pageLoadTimeout de 120 segundos.
- defaultCommandTimeout de 10 segundos.
- Bloqueio de serviços externos de publicidade e analytics
  por meio da configuração blockHosts.

Após esses ajustes, os dez cenários foram aprovados
pela interface gráfica, sem utilização de esperas fixas.

Os resultados headless foram obtidos antes desses ajustes.
Os resultados da interface gráfica correspondem às
execuções posteriores à otimização.

Por se tratar de um ambiente externo, não é possível
garantir a ausência de falhas intermitentes futuras.

## Limitações

Por se tratar de um ambiente externo, alterações na
interface, disponibilidade dos produtos, preços e
regras comerciais podem impactar a execução dos testes.

A autorização para execução da suíte automatizada
completa permanece pendente de confirmação.

Não são realizadas compras ou operações de pagamento.

## Autoria

**Anne Izabelle**

- Instituição: UNIESP
- Curso: Ciência da Computação
- Disciplina: Qualidade de Software
- Professor: Angelo Dias
- Avaliação: Marco VA02 — Seleção técnica final
- Período: 2026.2
- Data: Dezembro de 2026
