import addSlangPage from '../pages/addSlangPage'

describe('Add Slang Page', () => {

  beforeEach(() => {

    cy.session('login-session', () => {
      cy.login()
    })

    cy.visit('/inserir')

  })

  it('Should validate page elements', () => {

    addSlangPage.slangInput().should('be.visible')
    addSlangPage.meaningTextarea().should('be.visible')
    addSlangPage.exampleInput().should('be.visible')
    addSlangPage.adultSlangCheckbox().should('be.visible')
    addSlangPage.addSlangButton().should('be.visible')

  })

  it('Should validate initial form state', () => {

    addSlangPage.slangInput().should('have.value', '')
    addSlangPage.meaningTextarea().should('have.value', '')
    addSlangPage.exampleInput().should('have.value', '')

  })

  it('Should fill fields when clicking example link', () => {

    addSlangPage.fillExampleLink().click()

    addSlangPage.slangInput()
      .invoke('val')
      .should('not.be.empty')
      
    addSlangPage.meaningTextarea()
      .invoke('val')
      .should('not.be.empty')

    addSlangPage.exampleInput()
      .invoke('val')
      .should('not.be.empty')

  })

})