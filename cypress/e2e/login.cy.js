describe('User Login', () => {
  beforeEach(() => {
    cy.visit('/login')
  })

  it('should display the login form', () => {
    cy.get('input[type="email"]').should('be.visible')
    cy.get('input[type="password"]').should('be.visible')
    cy.get('button[type="submit"]').should('be.visible')
  })

  it('should log in with valid credentials', () => {
    cy.get('input[type="email"]').type('testuser123@gmail.com')
    cy.get('input[type="password"]').type('Test@1234')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/')
  })

  it('should show error on invalid credentials', () => {
    cy.get('input[type="email"]').type('wrong@email.com')
    cy.get('input[type="password"]').type('wrongpassword')
    cy.get('button[type="submit"]').click()
    cy.contains(/invalid|incorrect|error/i).should('be.visible')
  })
})