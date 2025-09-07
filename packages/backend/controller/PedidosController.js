import * as z from 'zod';
import {PedidosService} from "../services/PedidosService";
import {Moneda} from "../domain/Moneda";

export class PedidosController{
    constructor() {
        if (PedidosController.instance) {
            return PedidosController.instance;
        }
        PedidosController.instance = this;
    }

    crearPedido(req, res) {
        try {
            const body=req.body;
            const resultBody = pedidoSchema.safeParse(body);
            if (!resultBody.success) {
                return res.status(400).json({message: "ERROR: datos invalidos"});
            }
            const pedido = PedidosService.constructor().crearPedido(resultBody.data);
            res.status(201).json(pedido);
        } catch (e) {
            res.status(400).json({message: "Error en el pedido", error: e.errors});
        }
    }

}
const MonedasEnum = z.enum(['PESOS_ARG', 'DOLAR_USA', 'REAL']);

const itemSchema = z.object({
    producto: z.string().min(1),
    cantidad: z.number().min(1),
    precioUnitario: z.number().min(0),
});

const listaDeItemsSchema = z.array(itemSchema);

const coordenadasSchema = z.object({
    lat: z.number().min(-90).max(90),
    lon: z.number().min(-180).max(180),
});
const ciudadSchema = z.object({
    ciudad: z.string().min(1),
    provincia: z.object({
        provincia: z.string().min(1),
        pais:z.object({
            pais: z.string().min(1),
        })
    }),
});
const ubicacionSchema = z.object({
    coordenadas: coordenadasSchema,
    ciudad: ciudadSchema,
});
const direccionEntregaSchema = z.object({
    calle: z.string().min(1),
    altura: z.number(),
    codigoPostal: z.string().min(1), //TODO: regex(/^([A-Z]\d{4}[A-Z]{3}|\d{4})$/)
    ubicacion: ubicacionSchema
}).loose();

const pedidoSchema = z.object({
    comprador: z.string().min(1),
    total: z.number().min(0),
    moneda: MonedasEnum,
    items: listaDeItemsSchema,
    direccionEntrega: direccionEntregaSchema}).loose();




