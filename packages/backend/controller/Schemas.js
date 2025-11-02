import * as z from "zod";

export const cambioEstadoPedidoSchema = z.object({
    idUsuario: z.string().min(1),
    nuevoEstado: z.enum(["PENDIENTE","CONFIRMADO", "EN_PREPARACION","CANCELADO","ENVIADO","ENTREGADO"]),
    motivo: z.string(),
}).loose();

export const itemSchema = z.object({
    producto: z.string().min(1),
    cantidad: z.number().min(1),
    precioUnitario: z.number().min(0),
});

const listaDeItemsSchema = z.array(itemSchema);

/*
const coordenadasSchema = z.object({
    lat: z.number().min(-90).max(90),
    lon: z.number().min(-180).max(180),
});
*/

const ubicacionSchema = z.object({
    ciudad: z.string().min(1),
    provincia: z.string().min(1),
    pais: z.string().min(1),
});

const direccionEntregaSchema = z.object({
    calle: z.string().min(1),
    altura: z.number(),
    codigoPostal: z.string().min(1),
    ubicacion: ubicacionSchema,
    descripcion: z.string().optional(),
}).loose();



const MonedasEnum = z.enum(['PESOS_ARG', 'DOLAR_USA', 'REAL']);

export const pedidoSchema = z.object({
    comprador: z.string().min(1),
    vendedor: z.string().min(1),
    moneda: MonedasEnum,
    items: listaDeItemsSchema,
    direccionEntrega: direccionEntregaSchema
}).loose();


const credencialesSchema = z.object({
        email: z.string().min(1),
        password: z.string().min(6),
    }
);

export const usuarioSchema = z.object({
    nombre: z.string().min(1),
    telefono: z.number().min(1),
    tipo: z.enum(["COMPRADOR", "VENDEDOR", "ADMINISTRADOR"]),
    direccion: direccionEntregaSchema,
    imagenPerfil: z.string().min(1).optional(),
    credenciales: credencialesSchema
});


export const productoSchema = z.object({
    vendedor: z.string().min(1),
    nombre: z.string().min(1),
    titulo: z.string().min(1),
    descripcion: z.string().min(1),
    categorias: z.array(z.string().min(1)),
    precio: z.number().min(0),
    moneda: MonedasEnum,
    stock: z.number().min(0),
    imagenes: z.array(z.string().min(1)).optional(),
    //archivo: z.string().min(1).optional(),
});
