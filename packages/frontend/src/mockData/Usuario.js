export const mockUsuarios = [
    {
        id: "1",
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
            "productosVendidos": 1500,
            "productosActivos": 300,
            "rating": 4.9
        },
        categoria: "Tecnología",
        descripcion: "Tienda especializada en productos tecnológicos de alta calidad."
    },
    {
        id: "2",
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
    {
        id: "3",
        nombre: "Carlos Ramírez",
        initials: "CR",
        email: "carlos@deportes.com",
        password: "abc123",
        telefono: "1144556677",
        tipo: "vendedor",
        direccion: {
            calle: "Av. Rivadavia 2000",
            ciudad: "CABA",
            pais: "Argentina",
            provincia: "Ciudad de Buenos Aires",
            codigoPostal: "1033"
        },
        fechaAlta: new Date("2024-05-01"),
        pedidosRealizados: 23,
        stats: {
            "totalSales": 3200,
            "activeProducts": 120,
            "rating": 4.7
        },
        categoria: "Deportes",
        descripcion: "Artículos deportivos y equipamiento para todas las disciplinas."
    },
    {
        id: "4",
        nombre: "Lucía Fernández",
        initials: "LF",
        email: "lucia@hogar.com",
        password: "pass456",
        telefono: "1166778899",
        tipo: "vendedor",
        direccion: {
            calle: "Calle Libertad 456",
            ciudad: "Rosario",
            pais: "Argentina",
            provincia: "Santa Fe",
            codigoPostal: "2000"
        },
        fechaAlta: new Date("2024-06-15"),
        pedidosRealizados: 10,
        stats: {
            "totalSales": 900,
            "activeProducts": 80,
            "rating": 4.5
        },
        categoria: "Hogar",
        descripcion: "Decoración y accesorios para el hogar."
    },
    {
        id: "5",
        nombre: "Mateo López",
        initials: "ML",
        email: "mateo@compras.com",
        password: "m12345",
        telefono: "1177889900",
        tipo: "comprador",
        direccion: {
            calle: "Calle San Martín 890",
            ciudad: "Mendoza",
            pais: "Argentina",
            provincia: "Mendoza",
            codigoPostal: "5500"
        },
        fechaAlta: new Date("2024-07-20"),
        pedidosRealizados: 5
    },
    {
        id: "6",
        nombre: "Valentina Torres",
        initials: "VT",
        email: "valentina@moda.com",
        password: "vpass789",
        telefono: "1188990011",
        tipo: "vendedor",
        direccion: {
            calle: "Av. Santa Fe 1456",
            ciudad: "CABA",
            pais: "Argentina",
            provincia: "Ciudad de Buenos Aires",
            codigoPostal: "1020"
        },
        fechaAlta: new Date("2024-08-05"),
        pedidosRealizados: 30,
        stats: {
            "totalSales": 4500,
            "activeProducts": 200,
            "rating": 4.8
        },
        categoria: "Moda",
        descripcion: "Ropa y accesorios de moda para todas las edades."
    },
    {
        id: "7",
        nombre: "Federico Díaz",
        initials: "FD",
        email: "federico@techstore.com",
        password: "fd123456",
        telefono: "1199001122",
        tipo: "vendedor",
        direccion: {
            calle: "Calle Belgrano 333",
            ciudad: "Córdoba",
            pais: "Argentina",
            provincia: "Córdoba",
            codigoPostal: "5000"
        },
        fechaAlta: new Date("2024-09-12"),
        pedidosRealizados: 18,
        stats: {
            "totalSales": 2800,
            "activeProducts": 150,
            "rating": 4.6
        },
        categoria: "Tecnología",
        descripcion: "Componentes y accesorios tecnológicos."
    },
    {
        id: "8",
        nombre: "Sofía Morales",
        initials: "SM",
        email: "sofia@belleza.com",
        password: "s123456",
        telefono: "1122337788",
        tipo: "vendedor",
        direccion: {
            calle: "Av. Mitre 777",
            ciudad: "La Plata",
            pais: "Argentina",
            provincia: "Buenos Aires",
            codigoPostal: "1900"
        },
        fechaAlta: new Date("2024-10-02"),
        pedidosRealizados: 12,
        stats: {
            "totalSales": 1200,
            "activeProducts": 60,
            "rating": 4.4
        },
        categoria: "Belleza",
        descripcion: "Productos de belleza y cuidado personal."
    },
    {
        id: "9",
        nombre: "Diego Herrera",
        initials: "DH",
        email: "diego@compras.com",
        password: "dpass789",
        telefono: "1133445566",
        tipo: "comprador",
        direccion: {
            calle: "Calle San Juan 1010",
            ciudad: "Salta",
            pais: "Argentina",
            provincia: "Salta",
            codigoPostal: "4400"
        },
        fechaAlta: new Date("2024-11-01"),
        pedidosRealizados: 7
    },
    {
        id: "10",
        nombre: "Camila Rojas",
        initials: "CR",
        email: "camila@juguetes.com",
        password: "c123456",
        telefono: "1155667788",
        tipo: "vendedor",
        direccion: {
            calle: "Av. Libertador 500",
            ciudad: "Mar del Plata",
            pais: "Argentina",
            provincia: "Buenos Aires",
            codigoPostal: "7600"
        },
        fechaAlta: new Date("2024-11-20"),
        pedidosRealizados: 20,
        stats: {
            "totalSales": 2200,
            "activeProducts": 100,
            "rating": 4.7
        },
        categoria: "Juguetes",
        descripcion: "Juguetes educativos y recreativos."
    },
    {
        id: "11",
        nombre: "Martín Pérez",
        initials: "MP",
        email: "martin@compras.com",
        password: "mp123456",
        telefono: "1177558899",
        tipo: "comprador",
        direccion: {
            calle: "Calle Roca 234",
            ciudad: "Neuquén",
            pais: "Argentina",
            provincia: "Neuquén",
            codigoPostal: "8300"
        },
        fechaAlta: new Date("2024-12-01"),
        pedidosRealizados: 4
    }
];
