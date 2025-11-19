describe('Inicio de Sesión', () => {
    it('Inicia Sesion correctamente', () => {
        cy.visit('https://tienda-sol-grupo-4.netlify.app/login');
        cy.get('input[name="email"]').type('juan.perez@example.com');
        cy.get('input[name="password"]').type('passJuan45');
        cy.get('button[type="submit"]').click();
    });
})
