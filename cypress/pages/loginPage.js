class LoginPage {

  emailInput() {
    return cy.get('input[type="email"]')
  }

  passwordInput() {
    return cy.get('input[type="password"]')
  }

  loginButton() {
    return cy.contains('button', 'Entrar')
  }

  acceptCookiesButton() {
    return cy.contains('Aceitar')
  }

}

export default new LoginPage()