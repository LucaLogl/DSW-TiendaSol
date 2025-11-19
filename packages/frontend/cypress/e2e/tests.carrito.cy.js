describe('Carrito', () => {
  beforeEach(() => {
      cy.visit('https://tienda-sol-grupo-4.netlify.app/login');
      cy.get('input[name="email"]').type('juan.perez@example.com');
      cy.get('input[name="password"]').type('passJuan45');
      cy.get('button[type="submit"]').click();
  });

  it('Agrega cantidad de productos correctamente', () => {

      cy.contains('h3', 'Ver Tiendas').click();

      cy.url().should('include', '/vendedores/productosSearch');

      cy.get('.tienda-card-search').first().contains('a','Ver Tienda').click();

      cy.url().should('include', '/productos/'); cy.url().should('include', '/productosSearch');

      cy.get('.products-grid > div:nth-child(1)').contains('a','Ver Producto').click();
      cy.url().should('include', '/productos/');

      const botonAgregarProd= cy.get('.cantidad-selector').contains('button', '+');
      botonAgregarProd.click(); botonAgregarProd.click();

      //cy.get('.vendedor-nombre').should('contain.text', 'ElectroMundo');
      cy.get('.btn-agregar-carrito').contains('button', 'Agregar al Carrito').click();

      cy.get('.shopping-cart').click();
      cy.url().should('include', '/carrito');

      cy.get('.carrito-items').should('have.length', 1);
      cy.get('.cantidad-input').should('have.value', '3');
    })

})