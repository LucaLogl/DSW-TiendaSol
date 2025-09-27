import {PedidosService} from "../services/services/PedidosService.js";
import {Usuario} from "../domain/usuario/Usuario";
import {UsuariosRepository} from "../repository/UsuariosRepository.js";
import {ProductosRepository} from "../repository/ProductosRepository.js";
import {Producto} from "../domain/Producto.js";
import {ProductosService} from "../services/services/ProductosService.js";
import {NotificacionRepository} from "../repository/NotificacionRepository.js";
import {PedidosRepository} from "../repository/PedidosRepository.js";
import {Pedido} from "../domain/pedido/Pedido.js";
import {EstadoPedido} from "../domain/pedido/estadoPedido/EstadoPedido.js";
import {EstadoPedidosService} from "../services/services/EstadoPedidosService.js";
import {DireccionEntrega} from "../domain/pedido/DireccionEntrega.js";
import {Coordenadas} from "../domain/ubicacion/Coordenadas.js";
import {ItemPedido} from "../domain/pedido/ItemPedido.js";

describe('Pedidos Service Tests', () => {

    let pedidosService;
    let productosService;

    beforeEach(() => {


        pedidosService = PedidosService.instance();
        productosService = ProductosService.instance();
        const repoUsuarios = UsuariosRepository.instance()
        const repoProductos = ProductosRepository.instance();
        const repoPedidos =  PedidosRepository.instance();
        const estadoPedidosService= EstadoPedidosService.instance();

        const vendedor= new Usuario(1, "Juan", "juan@gmail.com", 10101010, "VENDEDOR");

        const comprador = new Usuario(
            2,
            "Ana Compradora",
            "ana@compras.com",
            9988776655,
            "COMPRADOR"
        );

        repoUsuarios.agregar(vendedor);
        repoUsuarios.agregar(comprador);


        const productoEjemplo = new Producto(
            1,
            1,
            'Producto de ejemplo',
            'Título del producto',
            'Descripción detallada del producto',
            ['categoria1', 'categoria2'],
            1000,
            'PESOS_ARG',
            50,
            ['imagen1.jpg', 'imagen2.jpg'],
            'archivo.pdf'
        );

        repoProductos.agregar(productoEjemplo);

        const itemEjemplo1= new ItemPedido(productoEjemplo,1,500);
        const itemEjemplo2 = new ItemPedido(productoEjemplo,2,150);
        const direccionEjemplo2 = new DireccionEntrega("street",123,1,"A","1000", null);
        const estadoEjemplo3 = estadoPedidosService.obtenerEstadoPedido("PENDIENTE");

        const pedido1 = new Pedido (3,2,1,
            [itemEjemplo1],500,"DOLAR_USA", direccionEjemplo2,estadoEjemplo3);

        const pedido2 = new Pedido (
            4,
            2,
            1,
            [itemEjemplo2],
            300,
            "EUR",
            new DireccionEntrega("Third Blvd",
                789,
                "3000", new Coordenadas(-36.7890,-60.1234)
            ),
            estadoPedidosService.obtenerEstadoPedido("PENDIENTE")
        );

        repoPedidos.agregar(pedido1);
        repoPedidos.agregar(pedido2);

    });

    describe('Crear pedido', () => {

        it('Debería crear un pedido correctamente', () => {
            const pedidoData = {
                "comprador": 2,
                "vendedor": 1,
                "items": [
                    {
                        "producto": 1,
                        "cantidad": 10,
                        "precioUnitario": 20
                    }
                ],
                "total": 400,
                "moneda": "PESOS_ARG",
                "direccionEntrega": {
                    "calle": "Main St",
                    "altura": 123,
                    "codigoPostal": "1000",
                    "coordenadas": {
                        "lat": -34.6037,
                        "lon": -58.3816
                    }
                }
            }

            return pedidosService.crearPedido(pedidoData)
                .then(pedido => {
                    expect(pedido.vendedor).toBeTruthy();
                    expect(pedido.comprador).toBeTruthy();
                    expect(pedido.items.length).toBe(1);
                    expect(pedido.total).toBe(400);
                    expect(pedido.direccionEntrega).toBeTruthy();
                    expect(pedido.id).toBe(1);
                });
        });

        it('Debería crearse un nuevo pedido con un id autoincrementado', () => {

            const pedidoData = {
                "comprador": 2,
                "vendedor": 1,
                "items": [
                    {
                        "producto": 1,
                        "cantidad": 14,
                        "precioUnitario": 30
                    }
                ],
                "total": 500,
                "moneda": "REAL",
                "direccionEntrega": {
                    "calle": "Backer Strasse",
                    "altura": 123,
                    "codigoPostal": "120",
                    "coordenadas": {
                        "lat": -44.6037,
                        "lon": -88.3816
                    }
                }
            }

            return pedidosService.crearPedido(pedidoData)
                .then(pedido => {
                    expect(pedido.id).toBe(2);
                });

        });
        it('Deberia actualizarse el stock del producto', () => {

            const producto = productosService.obtenerPorID(1);
            const expectedStock = 50 - 10 - 14
            expect(producto.stock).toBe(expectedStock);
        })


    })

    describe('Obtener pedido por ID', () => {

        it('Debería recibir el pedido si existe', () => {
            const pedido = pedidosService.obtenerPedidoPorID(3);

            expect(pedido).not.toBeNull();

            expect(pedido.items.length).toBe(1);
        })

    })

    describe('Cambiar estado del pedido', () => {

        it('Confirmar pedido', () => {

            pedidosService.actualizarEstado(3, "CONFIRMADO", 1, null);
            const pedido = pedidosService.obtenerPedidoPorID(3);
            expect(pedido.estado.estadoPedido).toBe("CONFIRMADO");
            expect(pedido.historialEstados.length).toBe(1);

        })

        it('Estado pedido en preparación', () => {

            pedidosService.actualizarEstado(3, "EN_PREPARACION", 1, null);
            const pedido = pedidosService.obtenerPedidoPorID(3);
            expect(pedido.estado.estadoPedido).toBe("EN_PREPARACION");
            expect(pedido.historialEstados.length).toBe(2);

        })

        it('Estado pedido enviado', () => {

            pedidosService.actualizarEstado(3, "ENVIADO", 1, null);
            const pedido = pedidosService.obtenerPedidoPorID(3);
            expect(pedido.estado.estadoPedido).toBe("ENVIADO");
            expect(pedido.historialEstados.length).toBe(3);
        })

        it('Cancelar pedido', () => {

            pedidosService.actualizarEstado(4, "CANCELADO", 2, "Quiero cancelar mi pedido porque no me gusta.");
            const pedido = pedidosService.obtenerPedidoPorID(4);
            expect(pedido.estado.estadoPedido).toBe("CANCELADO");
            expect(pedido.historialEstados.length).toBe(1);

        })
    })



})