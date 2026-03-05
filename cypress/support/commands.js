import loginPage from '../pages/loginPage'

Cypress.Commands.add('login', () => {

  cy.visit('/login')

  loginPage.acceptCookiesButton().then(($btn) => {
    if ($btn.is(':visible')) {
      cy.wrap($btn).click()
    }
  })

  loginPage.emailInput().type('guilhermearagao2001@hotmail.com', { force: true })

  loginPage.passwordInput().type('testeqapleno2026.', { force: true })

  loginPage.loginButton().click({ force: true })

  cy.contains('Meu Perfil', { timeout: 10000 }).should('be.visible')



    


})