// mockData/Usuario.js

export const mockUsuarios = [
    {
        id: 1,
        nombre: "Juan Pérez",
        initials: "JP",
        email: "juan@tiendasol.com",
        password: "123456",
        telefono: "1122334455",
        tipo: "vendedor",
        direccion: {
            calle: "Av. Corrientes 1234, CABA",
            ciudad: "Palermo",
            pais: "Argentina",
            provincia: "Ciudad de Buenos Aires",
            codigoPostal: "1043"
        },
        fechaAlta: new Date("2024-03-12"),
        pedidosRealizados: 15,
        stats: {
            "totalSales": 1500,
            "activeProducts": 300,
            "rating": 4.9
        },
        categoria: "Tecnología",
        descripcion: "Tienda especializada en productos tecnológicos de alta calidad."
    },
    {
        id: 2,
        nombre: "María González",
        initials: "MG",
        email: "maria@compras.com",
        password: "654321",
        telefono: "1199887766",
        tipo: "comprador",
        direccion: {
            calle: "Calle Falsa 123",
            ciudad: "La Plata",
            pais: "Argentina",
            provincia: "Buenos Aires",
            codigoPostal: "1406"
        },
        fechaAlta: new Date("2024-04-10"),
        pedidosRealizados: 8
    },
];
