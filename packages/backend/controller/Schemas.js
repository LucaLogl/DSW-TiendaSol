import * as z from "zod";

export const cambioEstadoPedidoSchema = z.object({
    idUsuario: z.string(),
    nuevoEstado: z.enum(["PENDIENTE","CONFIRMADO", "EN_PREPARACION","CANCELADO","ENVIADO","ENTREGADO"]),
    motivo: z.string(),
}).loose();

export const itemSchema = z.object({
    producto: z.string().min(1),
    cantidad: z.number().min(1),
    precioUnitario: z.number().min(0),
});

const listaDeItemsSchema = z.array(itemSchema);

const coordenadasSchema = z.object({
    lat: z.number().min(-90).max(90),
    lon: z.number().min(-180).max(180),
});

const direccionEntregaSchema = z.object({
    calle: z.string().min(1),
    altura: z.number(),
    codigoPostal: z.string().min(1),
    coordenadas: coordenadasSchema
}).loose();

const MonedasEnum = z.enum(['PESOS_ARG', 'DOLAR_USA', 'REAL']);

export const pedidoSchema = z.object({
    comprador: z.string().min(1),
    vendedor: z.string().min(1),
    moneda: MonedasEnum,
    items: listaDeItemsSchema,
    direccionEntrega: direccionEntregaSchema
}).loose();
