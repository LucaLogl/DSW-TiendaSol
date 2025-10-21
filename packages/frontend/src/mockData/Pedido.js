const pedidosEjemplo = [
    {
        id: "91218",
        numero: "ORD-2024-001",
        comprador: {
            nombre: "Juan Pérez",
            email: "juan@email.com"
        },
        vendedor: {
            nombre: "TechStore",
            gerente: "Juan Pérez",
            email: "info@techstore.com.ar",
            logo: null
        },
        items: [
            {
                producto: {
                    nombre: "Laptop Pro",
                    imagen: "https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/13-laptop-platinum-right-render-fy25:VP4-1260x795?fmt=png-alpha"
                },
                cantidad: 1,
                precioUnitario: 1200
            },
            {
                producto: {
                    nombre: "Mouse inalámbrico",
                    imagen: "https://www.electropoint.com.ar/mouse-inalambrico-usb-bluetooth-50-netmak-m690-color-negro/p/MLA41860182"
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