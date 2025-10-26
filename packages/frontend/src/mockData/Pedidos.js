const pedidosMock = [
    {
        id: "91218",
        comprador: {
            id: "1",
            nombre: "Juan Pérez",
            email: "juan@email.com"
        },
        vendedor: {
            id: "1",
            nombre: "TechStore",
            gerente: "Juan Pérez",
            email: "info@techstore.com.ar",
            logo: null
        },
        items: [
            {
                producto: {
                    id: "1",
                    vendedor: "vendedor001",
                    nombre: "Auriculares Inalámbricos",
                    titulo: "Auriculares Bluetooth con cancelación de ruido",
                    descripcion: "Disfrutá de tu música favorita sin cables. Batería de larga duración, micrófono incorporado y estuche de carga rápida.",
                    categorias: ["Electrónica", "Audio", "Accesorios"],
                    precio: 39999,
                    moneda: "ARS",
                    stock: 25,
                    imagenes: [
                        "https://example.com/auriculares1.png",
                        "https://example.com/auriculares2.png"
                    ],
                },
                cantidad: 1,
                precioUnitario: 1200
            },
            {
                producto: {
                    id: "2",
                    vendedor: "vendedor002",
                    nombre: "Mochila Urbana Impermeable",
                    titulo: "Mochila con compartimento para notebook",
                    descripcion: "Mochila resistente al agua, con varios bolsillos y espacio para notebook de hasta 15 pulgadas. Ideal para uso diario o viajes.",
                    categorias: ["Moda", "Accesorios", "Oficina"],
                    precio: 28999,
                    moneda: "ARS",
                    stock: 40,
                    imagenes: [
                        "https://example.com/mochila1.png",
                        "https://example.com/mochila2.png"
                    ],
                },
                cantidad: 2,
                precioUnitario: 50
            }
        ],
        total: 1300,
        moneda: "USD",
        direccionEntrega: {
            calle: "Av. Corrientes 1234",
            ciudad: "Hurlingham",
            provincia: "Buenos Aires",
            codigoPostal: "1686"
        },
        estado: "entregado",
        fechaCreacion: "13 de octubre, 2025",
        cantidadProductos: 3,
        historialEstados: [
            { estado: "confirmado", fecha: "13 Oct, 10:30" },
            { estado: "en preparación", fecha: "13 Oct, 14:15" },
            { estado: "enviado", fecha: "14 Oct, 09:00" },
            { estado: "entregado", fecha: "14 Oct, 16:45" }
        ]
    },
    {
        id: "91219",
        comprador: {
            id: "1",
            nombre: "Lucía Martínez",
            email: "luciamartinez@email.com"
        },
        vendedor: {
            id: "2",
            nombre: "Home&Style",
            gerente: "Carla Gómez",
            email: "ventas@homeandstyle.com",
            logo: null
        },
        items: [
            {
                producto: {
                    id: "5",
                    vendedor: "vendedor005",
                    nombre: "Lámpara de Mesa Minimalista",
                    titulo: "Lámpara LED de escritorio moderna",
                    descripcion: "Diseño elegante con luz cálida regulable. Ideal para espacios de trabajo o lectura.",
                    categorias: ["Hogar", "Iluminación"],
                    precio: 24999,
                    moneda: "ARS",
                    stock: 12,
                    imagenes: [
                        "https://example.com/lampara1.png"
                    ],
                },
                cantidad: 1,
                precioUnitario: 24999
            }
        ],
        total: 24999,
        moneda: "ARS",
        direccionEntrega: {
            calle: "Belgrano 987",
            ciudad: "Córdoba",
            provincia: "Córdoba",
            codigoPostal: "5000"
        },
        estado: "enviado",
        fechaCreacion: "15 de octubre, 2025",
        cantidadProductos: 1,
        historialEstados: [
            { estado: "confirmado", fecha: "15 Oct, 08:45" },
            { estado: "en preparación", fecha: "15 Oct, 11:20" },
            { estado: "enviado", fecha: "16 Oct, 09:00" }
        ]
    },
    {
        id: "91220",
        comprador: {
            id: "4",
            nombre: "Matías López",
            email: "matiaslopez@email.com"
        },
        vendedor: {
            id: "3",
            nombre: "GreenMarket",
            gerente: "Laura Silva",
            email: "contacto@greenmarket.com",
            logo: null
        },
        items: [
            {
                producto: {
                    id: "8",
                    vendedor: "vendedor008",
                    nombre: "Botella Reutilizable de Acero",
                    titulo: "Botella térmica ecológica 750ml",
                    descripcion: "Mantiene la temperatura por 12 horas. Material libre de BPA, ideal para uso diario.",
                    categorias: ["Sustentable", "Accesorios", "Hogar"],
                    precio: 8999,
                    moneda: "ARS",
                    stock: 60,
                    imagenes: [
                        "https://example.com/botella1.png"
                    ],
                },
                cantidad: 2,
                precioUnitario: 8999
            },
            {
                producto: {
                    id: "9",
                    vendedor: "vendedor008",
                    nombre: "Set de Sorbetes de Acero",
                    titulo: "Pack x4 con cepillo limpiador",
                    descripcion: "Ideal para reducir el uso de plástico. Incluye funda de lino.",
                    categorias: ["Sustentable", "Cocina"],
                    precio: 2999,
                    moneda: "ARS",
                    stock: 100,
                    imagenes: [
                        "https://example.com/sorbetes1.png"
                    ],
                },
                cantidad: 1,
                precioUnitario: 2999
            }
        ],
        total: 20997,
        moneda: "ARS",
        direccionEntrega: {
            calle: "Las Heras 432",
            ciudad: "Rosario",
            provincia: "Santa Fe",
            codigoPostal: "2000"
        },
        estado: "en preparación",
        fechaCreacion: "20 de octubre, 2025",
        cantidadProductos: 3,
        historialEstados: [
            { estado: "confirmado", fecha: "20 Oct, 10:00" },
            { estado: "en preparación", fecha: "20 Oct, 13:40" }
        ]
    },
    {
        id: "91221",
        comprador: {
            id: "7",
            nombre: "Sofía Herrera",
            email: "sofia.herrera@email.com"
        },
        vendedor: {
            id: "4",
            nombre: "PetWorld",
            gerente: "Carlos Méndez",
            email: "soporte@petworld.com",
            logo: null
        },
        items: [
            {
                producto: {
                    id: "12",
                    vendedor: "vendedor012",
                    nombre: "Cama para Perro XL",
                    titulo: "Cama ortopédica con espuma viscoelástica",
                    descripcion: "Proporciona máximo confort para perros grandes. Funda lavable y antideslizante.",
                    categorias: ["Mascotas", "Hogar"],
                    precio: 35999,
                    moneda: "ARS",
                    stock: 15,
                    imagenes: [
                        "https://example.com/cama1.png"
                    ],
                },
                cantidad: 1,
                precioUnitario: 35999
            }
        ],
        total: 35999,
        moneda: "ARS",
        direccionEntrega: {
            calle: "Rivadavia 2210",
            ciudad: "Mar del Plata",
            provincia: "Buenos Aires",
            codigoPostal: "7600"
        },
        estado: "confirmado",
        fechaCreacion: "22 de octubre, 2025",
        cantidadProductos: 1,
        historialEstados: [
            { estado: "confirmado", fecha: "22 Oct, 09:50" }
        ]
    },
    {
        id: "91222",
        comprador: {
            id: "1",
            nombre: "Tomás Díaz",
            email: "tomas.diaz@email.com"
        },
        vendedor: {
            id: "5",
            nombre: "BookHaven",
            gerente: "Marina Torres",
            email: "contacto@bookhaven.com",
            logo: null
        },
        items: [
            {
                producto: {
                    id: "15",
                    vendedor: "vendedor015",
                    nombre: "El Nombre del Viento",
                    titulo: "Libro de fantasía de Patrick Rothfuss",
                    descripcion: "Edición especial tapa dura. Uno de los libros más aclamados del género.",
                    categorias: ["Libros", "Fantasía"],
                    precio: 15999,
                    moneda: "ARS",
                    stock: 30,
                    imagenes: [
                        "https://example.com/libro1.png"
                    ],
                },
                cantidad: 1,
                precioUnitario: 15999
            },
            {
                producto: {
                    id: "16",
                    vendedor: "vendedor015",
                    nombre: "Marcadores Fluorescentes",
                    titulo: "Pack x6 colores surtidos",
                    descripcion: "Perfectos para subrayar, con tinta de secado rápido y colores brillantes.",
                    categorias: ["Oficina", "Accesorios"],
                    precio: 3999,
                    moneda: "ARS",
                    stock: 80,
                    imagenes: [
                        "https://example.com/marcadores1.png"
                    ],
                },
                cantidad: 1,
                precioUnitario: 3999
            }
        ],
        total: 19998,
        moneda: "ARS",
        direccionEntrega: {
            calle: "San Martín 305",
            ciudad: "San Isidro",
            provincia: "Buenos Aires",
            codigoPostal: "1642"
        },
        estado: "enviado",
        fechaCreacion: "24 de octubre, 2025",
        cantidadProductos: 2,
        historialEstados: [
            { estado: "confirmado", fecha: "24 Oct, 08:00" },
            { estado: "en preparación", fecha: "24 Oct, 10:15" },
            { estado: "enviado", fecha: "24 Oct, 17:00" }
        ]
    }
];

export default pedidosMock;
