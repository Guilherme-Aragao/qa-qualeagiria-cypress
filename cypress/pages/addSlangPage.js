class AddSlangPage {

  slangInput() {
    return cy.get('input[placeholder="Gíria ou termo..."]')
  }

  meaningTextarea() {
    return cy.get('textarea[placeholder="Explicação da Gíria..."]')
  }

  exampleInput() {
    return cy.get('input[placeholder="Exemplo de como usar a gíria..."]')
  }

  adultSlangCheckbox() {
    return cy.contains('É uma gíria adulta?')
  }

  addSlangButton() {
    return cy.contains('Adicionar Gíria')
  }

  fillExampleLink() {
    return cy.contains('Clique aqui')
  }

}

export default new AddSlangPage()