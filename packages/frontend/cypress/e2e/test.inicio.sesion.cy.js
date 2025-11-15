describe('Inicio de Sesión', () => {
    it('Inicia Sesion correctamente', () => {
        cy.visit('https://tienda-sol-grupo-4.netlify.app/login');
        cy.get('input[name="email"]').type('juanperez@hotmail.com');
        cy.get('input[name="password"]').type('JuanP123');
        cy.get('button[type="submit"]').click();
    });
})
