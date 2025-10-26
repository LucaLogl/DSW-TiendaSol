const pedidosEjemplo = [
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
            codigoPostal: "CABA"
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
    }
];

export default pedidosEjemplo ;