export const notificacionesMock = [
    // Juan Pérez
    {
        id: "1",
        idPedido: 1223,
        usuarioDestino: {
            id: "1",
            nombre: "Juan Pérez",
        },
        mensaje: "Se entregó el pedido #1223.",
        fechaAlta: '2024-05-29',
        esLeida: false,
        fechaLeida: null
    },
    {
        id: "4",
        idPedido: 1226,
        usuarioDestino: {
            id: "1",
            nombre: "Juan Pérez",
        },
        mensaje: "El pedido #1226 está en camino.",
        fechaAlta: '2024-06-05',
        esLeida: true,
        fechaLeida: '2024-06-06'
    },
    {
        id: "5",
        idPedido: 1227,
        usuarioDestino: {
            id: "1",
            nombre: "Juan Pérez",
        },
        mensaje: "Se ha actualizado el estado del pedido #1227.",
        fechaAlta: '2024-06-07',
        esLeida: false,
        fechaLeida: null
    },

    // Maria Gómez
    {
        id: "2",
        idPedido: 1224,
        usuarioDestino: {
            id: "2",
            nombre: "Maria Gómez",
        },
        mensaje: "El pedido #1224 está retrasado.",
        fechaAlta: '2024-05-28',
        esLeida: true,
        fechaLeida: '2024-05-30'
    },
    {
        id: "6",
        idPedido: 1228,
        usuarioDestino: {
            id: "2",
            nombre: "Maria Gómez",
        },
        mensaje: "Nuevo comentario en el pedido #1228.",
        fechaAlta: '2024-06-02',
        esLeida: false,
        fechaLeida: null
    },
    {
        id: "7",
        idPedido: 1229,
        usuarioDestino: {
            id: "2",
            nombre: "Maria Gómez",
        },
        mensaje: "Se entregó el pedido #1229.",
        fechaAlta: '2024-06-08',
        esLeida: true,
        fechaLeida: '2024-06-09'
    },

    // Carlos Ruiz
    {
        id: "3",
        idPedido: 1225,
        usuarioDestino: {
            id: "3",
            nombre: "Carlos Ruiz",
        },
        mensaje: "Nuevo comentario en el pedido #1225.",
        fechaAlta: '2024-05-27',
        esLeida: false,
        fechaLeida: null
    },
    {
        id: "8",
        idPedido: 1230,
        usuarioDestino: {
            id: "3",
            nombre: "Carlos Ruiz",
        },
        mensaje: "El pedido #1230 está listo para envío.",
        fechaAlta: '2024-06-01',
        esLeida: true,
        fechaLeida: '2024-06-03'
    },
    {
        id: "9",
        idPedido: 1231,
        usuarioDestino: {
            id: "3",
            nombre: "Carlos Ruiz",
        },
        mensaje: "Se entregó el pedido #1231.",
        fechaAlta: '2024-06-04',
        esLeida: false,
        fechaLeida: null
    }
];
