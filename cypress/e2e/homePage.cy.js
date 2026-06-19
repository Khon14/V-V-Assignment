describe('Homepage', () => {
  it('loads and shows the navbar', () => {
    cy.visit('/');
    cy.get('header.header-top-strip').should('be.visible');
  });
});