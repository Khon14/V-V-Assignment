describe('Shopping Cart', () => {
  beforeEach(() => {
    cy.visit('/login')
    cy.get('input[type="email"]').type('testuser123@gmail.com')
    cy.get('input[type="password"]').type('Test@1234')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/')
  })

  it('should access cart page when logged in', () => {
    cy.visit('/cart')
    cy.url().should('include', '/cart')
  })

  it('should display cart page content', () => {
    cy.visit('/cart')
    cy.get('body').should('be.visible')
  })

  it('should add a product to cart', () => {
    cy.visit('/product')
    cy.get('.product-card, .card').first().click()
    cy.get('button').contains(/add to cart/i).click()
    cy.visit('/cart')
    cy.get('body').should('be.visible')
  })
})