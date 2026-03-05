# Teste Técnico QA - Automação com Cypress

Este projeto contém a automação de testes desenvolvida como parte de um teste técnico para a posição de QA.

O objetivo foi analisar uma página real do site **Qual é a Gíria** e desenvolver testes automatizados para validar os principais elementos da interface.

Site analisado:

https://qualeagiria.com.br

A automação foi desenvolvida utilizando **Cypress** e seguindo o padrão **Page Object Model (POM)** para melhor organização e manutenção do código.

---

# Tecnologias Utilizadas

- Cypress
- JavaScript
- Page Object Model (POM)

---

# Estrutura do Projeto

cypress
│
├─ e2e
│ └─ addSlang.cy.js
│
├─ pages
│ ├─ loginPage.js
│ └─ addSlangPage.js
│
├─ support
│ └─ commands.js
│
cypress.config.js


---

# Cenários Automatizados

Os testes automatizados validam os principais elementos da página **Adicionar Gíria**.

### 1. Validação dos elementos da página

Verifica se os principais elementos da interface estão visíveis:

- Campo de gíria
- Campo de explicação da gíria
- Campo de exemplo de uso
- Checkbox de gíria adulta
- Botão "Adicionar Gíria"

---

### 2. Validação do estado inicial do formulário

Valida que os campos do formulário estão vazios ao acessar a página.

---

### 3. Preenchimento automático através do exemplo

Verifica se ao clicar no link **"Clique aqui"** os campos são preenchidos automaticamente com um exemplo de gíria.

---

# Autenticação

A página **Adicionar Gíria** exige autenticação.

Para otimizar a execução dos testes foi utilizado o recurso **cy.session()** do Cypress, permitindo reutilizar a sessão de login entre os testes.

---

# Como Executar o Projeto

### Instalar dependências

npm install

---

### Executar os testes com interface

npx cypress open


---

# Observações da Análise de Usabilidade

Durante a análise da página **Adicionar Gíria**, foram identificados alguns pontos de melhoria:

- Não há mensagem de confirmação após adicionar uma gíria.
- Os campos do formulário utilizam apenas **placeholder**, sem **labels**, o que pode prejudicar a usabilidade.
- Não há identificação visual para diferenciar **gírias adultas** das demais.
- Não há indicação de quais campos são obrigatórios.
- Foram identificados problemas de **responsividade em dispositivos móveis**.

---

# Autor

Guilherme Aragão