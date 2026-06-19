describe('User Registration', () => {
  beforeEach(() => {
    cy.visit('/signup')
  })

  it('should display the signup form', () => {
    cy.get('input[type="email"]').should('be.visible')
    cy.get('input[type="password"]').should('be.visible')
    cy.get('button[type="submit"]').should('be.visible')
  })

  it('should register a new user', () => {
    cy.get('input[type="email"]').type('newtestuser@gmail.com')
    cy.get('input[type="password"]').type('Test@1234')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/login')
  })

  it('should show error on duplicate email', () => {
    cy.get('input[type="email"]').type('testuser123@gmail.com')
    cy.get('input[type="password"]').type('Test@1234')
    cy.get('button[type="submit"]').click()
    cy.contains(/already|exists|registered|error/i).should('be.visible')
  })
})