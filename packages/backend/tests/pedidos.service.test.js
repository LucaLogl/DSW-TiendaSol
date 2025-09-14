import {PedidosService} from "../services/PedidosService.js";
import {Usuario} from "../domain/usuario/Usuario";
import {UsuariosRepository} from "../repository/UsuariosRepository.js";
import {ProductosRepository} from "../repository/ProductosRepository.js";
import {Producto} from "../domain/Producto.js";
import {ProductosService} from "../services/ProductosService.js";
import {NotificacionRepository} from "../repository/NotificacionRepository.js";

describe('Pedidos Service Tests', () => {

    let pedidosService;
    let productosService;
    beforeEach(() => {
        pedidosService = new PedidosService();
        productosService = new ProductosService();

        const vendedor= new Usuario("1", "Juan", "juan@gmail.com", "010101010", "VENDEDOR");
        const comprador = new Usuario(
            "2",
            "Ana Compradora",
            "ana@compras.com",
            "9988776655",
            "COMPRADOR"
        );


        const repoUsuarios = new UsuariosRepository()
        repoUsuarios.agregarUsuario(vendedor); repoUsuarios.agregarUsuario(comprador);
        const repoProductos = new ProductosRepository()
        // Example usage
        const productoEjemplo = new Producto(
            "1", // id
            "1", // vendedor
            'Producto de ejemplo', // nombre
            'Título del producto', // titulo
            'Descripción detallada del producto', // descripcion
            ['categoria1', 'categoria2'], // categorias
            1000, // precio
            'PESOS_ARG', // moneda
            50, // stock
            ['imagen1.jpg', 'imagen2.jpg'], // imagenes
            'archivo.pdf' // archivo
        );
        repoProductos.agregarProducto(productoEjemplo);

    });

    describe('Crear pedido', () => {

        it('Debería crear un pedido correctamente', () => {
            const pedidoData = {
                "comprador": "2",
                "vendedor": "1",
                "items": [
                    {
                        "producto": "1",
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

            const pedido = pedidosService.crearPedido(pedidoData);

            expect(pedido.vendedor).toBeTruthy();
            expect(pedido.comprador).toBeTruthy();
            expect(pedido.items.length).toBe(1);
            expect(pedido.total).toBe(400);
            expect(pedido.direccionEntrega).toBeTruthy();
            expect(pedido.id).toBe(1);
            console.log(pedido.items[0].producto);
        });

        it('Debería crearse un nuevo pedido con un id autoincrementado', () => {

            const pedidoData = {
                "comprador": "2",
                "vendedor": "1",
                "items": [
                    {
                        "producto": "1",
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

            const pedido = pedidosService.crearPedido(pedidoData);

            expect(pedido.id).toBe(2);
        });
        it('Deberia actualizarse el stock del producto', () => {

            const producto = productosService.obtenerPorID("1");
            const expectedStock = 50 - 10 - 14
            expect(producto.stock).toBe(expectedStock);
        })


    })

    describe('Obtener pedido por ID', () => {

        it('Debería recibir el pedido si existe', () => {
            const pedido = pedidosService.obtenerPedidoPorID(1);
            expect(pedido).not.toBeNull();
            console.log(pedido);

            expect(pedido.items.length).toEqual(1);
        })

    })

    describe('Cambiar estado del pedido', () => {

        it('Confirmar pedido', () => {

            pedidosService.actualizarEstado(2, "CANCELADO")
            const pedido = pedidosService.obtenerPedidoPorID(2);
            expect(pedido.estado.estadoPedido).toBe("CANCELADO");
            expect(pedido.historialEstados.length).toBe(1);

        })

        it('Cancelar pedido', () => {

            pedidosService.actualizarEstado(1, "CANCELADO")
            const pedido = pedidosService.obtenerPedidoPorID(1);
            expect(pedido.estado.estadoPedido).toBe("CANCELADO");
            expect(pedido.historialEstados.length).toBe(1);


        })
    })



})