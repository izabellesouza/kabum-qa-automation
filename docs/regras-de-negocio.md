
# Regras de Negócio — KaBuM!

## 1. Sistema alvo

- Sistema: KaBuM!
- URL: https://www.kabum.com.br/
- Segmento: E-commerce de tecnologia
- Tipo de teste: End-to-End (E2E)

## 2. Objetivo

Validar o comportamento das funcionalidades de busca de
produtos e gerenciamento do carrinho de compras, por meio
de testes automatizados utilizando Cypress.

## 3. Escopo

### F01 - Busca de produtos

Validar a pesquisa de produtos e a navegação pelos
resultados apresentados ao usuário.

### F02 - Carrinho de compras

Validar a inclusão, alteração e remoção de produtos
no carrinho de compras.

## 4. Fora do escopo

- Autenticação de usuários.
- Cadastro de clientes.
- Processamento de pagamentos.
- Finalização de compras.
- Testes de carga e desempenho.

## 5. Regras de negócio

### 5.1. Busca de produtos

| ID | Regra de negócio | Status |
|---|---|---|
| RN01 | O sistema deve permitir a pesquisa de produtos por palavras-chave. | Validada por automação |
| RN02 | O sistema deve direcionar o usuário para a categoria correspondente quando aplicável. | Validada por automação |
| RN03 | O sistema deve informar quando não encontrar resultados para uma pesquisa. | Validada por automação |
| RN04 | O sistema deve permitir acessar os detalhes de um produto apresentado nos resultados. | Validada por automação |

### 5.2. Carrinho de compras

| ID | Regra de negócio | Status |
|---|---|---|
| RN05 | O sistema deve permitir adicionar produtos disponíveis ao carrinho. | Validada por automação |
| RN06 | O sistema deve permitir alterar a quantidade de um produto no carrinho, respeitando a disponibilidade. | Validada por automação no cenário de aumento de quantidade |
| RN07 | O sistema deve atualizar o subtotal conforme a quantidade de produtos, considerando a mesma modalidade de pagamento. | Validada por automação para pagamento via Pix |
| RN08 | O sistema deve permitir remover produtos do carrinho mediante confirmação do usuário. | Validada por automação |
| RN09 | O sistema deve informar quando o carrinho estiver vazio. | Validada por automação |

## 6. Considerações

As regras de negócio foram levantadas por meio da exploração
manual do sistema e da execução da prova de conceito com Cypress.

A validação automatizada dos dez casos de teste foi
concluída com sucesso nos modos headless e interface gráfica,
em execuções realizadas nos dias 05 e 06/12/2026.

### Resultados consolidados

| Funcionalidade | Headless | Interface gráfica |
|---|---:|---:|
| Busca de produtos | 5/5 | 5/5 |
| Carrinho de compras | 5/5 | 5/5 |
| Total | 10/10 | 10/10 |

As execuções bem-sucedidas apresentaram uma taxa de
aprovação de 100%.

Durante a validação pela interface gráfica, foram
identificadas falhas intermitentes de carregamento,
tratadas por meio de ajustes na configuração do Cypress.

A execução headless foi realizada antes dos ajustes
finais de configuração.

A validação contempla os comportamentos definidos nos
casos de teste, sem representar uma cobertura integral
de todas as possibilidades das regras de negócio.

Os testes não contemplam a finalização de compras,
pagamentos ou utilização de dados pessoais de clientes.

A autorização formal da loja para execução dos testes
automatizados não foi confirmada.
