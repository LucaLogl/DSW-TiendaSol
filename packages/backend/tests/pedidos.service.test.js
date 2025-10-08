import {PedidosService} from "../services/services/PedidosService.js";
import {Usuario} from "../domain/usuario/Usuario";
import {Producto} from "../domain/Producto.js";
import {ProductosService} from "../services/services/ProductosService.js";
import {PedidosRepository} from "../repository/PedidosRepository.js";
import {EstadoPedidosService} from "../services/services/EstadoPedidosService.js";
import {DireccionEntrega} from "../domain/pedido/DireccionEntrega.js";
import {ItemPedido} from "../domain/pedido/ItemPedido.js";
import {PedidosFactory} from "../services/factories/PedidosFactory.js";
import {UsuariosService} from "../services/services/UsuariosService.js";
import {ObjectId} from "mongodb";
import {PedidoDTO} from "../presentation/PedidoDTO.js";

describe('Pedidos Service Tests', () => {

    let pedidosService;
    let repoMock;
    let factoryMock;
    let productosService;
    let estadosService;
    let usuariosService;

    beforeEach(() => {

        repoMock =  PedidosRepository.instance();
        factoryMock= PedidosFactory.instance();
        estadosService = EstadoPedidosService.instance();
        productosService = ProductosService.instance();
        usuariosService = UsuariosService.instance();

        jest.clearAllMocks();

        let pedidoAux={
            id: null,
            comprador: { nombre: "Comprador de prueba" },
            vendedor: { nombre: "Vendedor de prueba" },
            items: [{ producto: { nombre: "Producto de prueba" }, cantidad: 2, precioUnitario: 100 }],
            total: 200,
            moneda: "PESOS_ARG",
            direccionEntrega: { calle: "Calle Falsa", altura: 123 },
            estado: { estadoPedido: "PENDIENTE", sgtesEstadosPosibles: ["CANCELADO", "CONFIRMADO"] },
            historialEstados: [],
            actualizarEstado(estadoPedido, usuarioId, motivo) {
                this.estado = estadoPedido;
                this.historialEstados.push({ estadoPedido, fecha: new Date(), usuarioId, motivo });
                return this;
            }
        }

        repoMock.agregar = jest.fn(pedido => Promise.resolve({ ...pedido, id: Math.floor(Math.random() * 1000) }));
        repoMock.existe = jest.fn(id => Promise.resolve(id === 1));
        repoMock.obtenerPorID = jest.fn(id => Promise.resolve({ ...pedidoAux, id: id }));
        //repoMock.obtenerPorID = jest.fn(id => Promise.resolve(JSON.parse(JSON.stringify({ ...pedido, id: id }))));
        repoMock.actualizar = jest.fn(pedido => Promise.resolve({ ...pedido, actualizado: true }));
        repoMock.obtenerDe = jest.fn(idUsuario => Promise.resolve([
            {
                "id": "665f1a2b3c4d5e6f7a8b9c0a",
                "comprador": {
                    "_id": `${idUsuario}`,
                    "nombre": "Juan Pérez",
                    "email": "juan.perez@email.com",
                    "telefono": 123456789,
                    "tipo": "COMPRADOR",
                    "fechaAlta": "2024-06-01T12:34:56.789Z",
                    "__v": 0
                },
                "vendedor": {
                    "_id": "665b1f2e8c1a4e2b7c8j2g73",
                    "nombre": "Tienda XYZ",
                    "email": "tiendaxyz@email.com",
                    "telefono": 123456789,
                    "tipo": "VENDEDOR",
                    "fechaAlta": "2024-08-03T12:34:56.789Z",
                    "__v": 0
                },
                "items": [
                    {
                        "_id": "665f1a2b3c4d5e6f7a8b9c0d",
                        "producto": "665f1a2b3c4d5e6f7a8b9c0e",
                        "cantidad": 2,
                        "precioUnitario": 100
                    },
                    {
                        "_id": "665f1a2b3c4d5e6f7a8b9c0d",
                        "producto": "665f1a2b3c4d5e6f7a8b9c0e",
                        "cantidad": 7,
                        "precioUnitario": 300
                    }
                ],
                "total": 400,
                "moneda": "PESOS_ARG",
                "direccionEntrega": {
                    "_id": "665b1e2f8c1a4e2b8c1a4e2b",
                    "calle": "Ejemplo",
                    "altura": 123,
                    "piso": 2,
                    "departamento": "A",
                    "codigoPostal": "1234",
                    "ubicacion": {
                        "_id": "68e173f73b1400c7d562e1ab",
                        "coordenadas": {
                            "lat": -34.6037,
                            "long": -58.3816,
                            "_id": "68e173f73b1400c7d562e1ac"
                        },
                        "ubicacionMapa": {
                            "ciudad": "Buenos Aires",
                            "provincia": "",
                            "pais": "Argentina",
                            "_id": "68e173f73b1400c7d562e1ad"
                        },
                        "__v": 0
                    }
                },
                "estado": "PENDIENTE",
                "fechaCreacion": "2024-06-10T12:34:56Z",
                "historialEstados": []
            },
            {
                "id": "775f1a2b3c4d5e6f7a8b9c0b",
                "comprador": {
                    "_id": `${idUsuario}`,
                    "nombre": "Juan Pérez",
                    "email": "jjperez@gmail.com",
                    "telefono": 123456789,
                    "tipo": "COMPRADOR",
                    "fechaAlta": "2024-06-01T12:34:56.789Z",
                    "__v": 0
                },
                "vendedor": {
                    "_id": "665b1f2e8c1a4e2b7c8j2g73",
                    "nombre": "Tienda XYZ",
                    "email": "ttienda@gmail.com",
                    "telefono": 123456789,
                    "tipo": "VENDEDOR",
                    "fechaAlta": "2024-08-03T12:34:56.789Z",
                    "__v": 0
                },
                "items": [
                    {
                        "_id": "775f1a2b3c4d5e6f7a8b9c0d",
                        "producto": "775f1a2b3c4d5e6f7a8b9c0e",
                        "cantidad": 1,
                        "precioUnitario": 200
                    }
                ],
                "total": 200,
                "moneda": "PESOS_ARG",
                "direccionEntrega": {
                    "_id": "665b1e2f8c1a4e2b8c1a4e2b",
                    "calle": "Ejemplo",
                    "altura": 123,
                    "piso": 2,
                    "departamento": "A",
                    "codigoPostal": "1234",
                    "ubicacion": {
                        "_id": "68e173f73b1400c7d562e1ab",
                        "coordenadas": {
                            "lat": -34.6037,
                            "long": -58.3816,
                            "_id": "68e173f73b1400c7d562e1ac"
                        },
                        "ubicacionMapa": {
                            "ciudad": "Buenos Aires",
                            "provincia": "",
                            "pais": "Argentina",
                            "_id": "68e173f73b1400c7d562e1ad"
                        },
                        "__v": 0
                    }
                },
                "estado": "PENDIENTE",
                "fechaCreacion": "2024-06-11T12:34:56Z",
                "historialEstados": []
            }
        ]));

        usuariosService.obtenerPor = jest.fn(id => Promise.resolve(
            new Usuario({
                id: id,
                nombre: `Usuario ${id}`,
                email: "prueba123@gmail.com",
                telefono: 123456,
                tipo: id % 2 === 0 ? "COMPRADOR" : "VENDEDOR",
            })
        ));
        const vendedor = new Usuario({
            //_id: "68e173b43b1400c7d562e193",
            nombre: `Usuario`,
            email: "prueba123@gmail.com",
            telefono: 123456,
            tipo:"VENDEDOR",
        });
        vendedor._id=new ObjectId("68e173b43b1400c7d562e193");

        factoryMock.crearItems = jest.fn(itemsData => Promise.resolve(
            itemsData.map(itemData => new ItemPedido(
                new Producto(vendedor, `Producto ${itemData.producto}`, `Titulo para Producto ${itemData.producto}`
                    , "descripcion", ["categoria 1"],50, "PESOS_ARG", 1000, []),
                itemData.cantidad,
                itemData.precioUnitario
            ))
        ));
        factoryMock.crearDireccionEntrega = jest.fn(direccionData => Promise.resolve(()=>{
             new DireccionEntrega(
                direccionData.calle,
                direccionData.altura,
                direccionData.piso,
                direccionData.departamento,
                direccionData.codigoPostal,
                null
            )}
        ));

        pedidosService = PedidosService.instance();
        pedidosService.pedidosRepository = repoMock;
        pedidosService.estadoPedidosService = estadosService;
        pedidosService.pedidosFactory = factoryMock;
        pedidosService.productosService = productosService;
        pedidosService.usuariosService = usuariosService;

    });

    describe('Crear pedido', () => {

        it('Debería crear un pedido correctamente', () => {
            const pedidoData =
                {
                    "comprador": "68e173af3b1400c7d562e192",
                    "vendedor": "68e173b43b1400c7d562e193",
                    "moneda": "PESOS_ARG",
                    "items": [
                        {
                            "producto": "68e173cd3b1400c7d562e19d",
                            "cantidad": 2,
                            "precioUnitario": 2500
                        },
                        {
                            "producto": "68e173c63b1400c7d562e198",
                            "cantidad": 1,
                            "precioUnitario": 3000
                        }
                    ],
                    "direccionEntrega": {
                        "calle": "Avenida Siempre Viva",
                        "altura": 742,
                        "codigoPostal": "1234",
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
                    expect(pedido.items.length).toBe(2);
                    expect(pedido.total).toBe(8000);
                    expect(pedido.direccionEntrega).toBeTruthy();
                });
        });
    })

    describe('Obtener pedido por ID', () => {

        it('Debería recibir el pedido si existe', () => {
            return pedidosService.obtenerPedidoPorID(3)
                .then(pedido => {
                    expect(pedido).not.toBeNull();
                    expect(pedido.items.length).toBe(1);
                });
        })

        // nuevo
        it('Debería devolver null si el pedido no existe', () => {
            repoMock.obtenerPorID.mockResolvedValueOnce(null);

            return pedidosService.obtenerPedidoPorID(999)
                .then(pedido => {
                    expect(pedido).toBeNull();
                    expect(repoMock.obtenerPorID).toHaveBeenCalledWith(999);
                });
        });

    })

    describe('Cambiar estado del pedido', () => {

        it('Confirmar pedido', () => {

            pedidosService.actualizarEstado(3, "CONFIRMADO", 1, null)
                .then(pedido => {
                    expect(pedido.estado.estadoPedido).toBe("CONFIRMADO");
                    expect(pedido.historialEstados.length).toBe(1);
                });

        })
        it('Estado pedido en preparación', () => {
            return pedidosService.actualizarEstado(3, "CONFIRMADO", 1, null)
                .then(() => pedidosService.actualizarEstado(3, "EN_PREPARACION", 1, null))
                .then(pedido => {
                    expect(pedido.estado.estadoPedido).toBe("EN_PREPARACION");
                    expect(pedido.historialEstados.length).toBe(2);
                });
        })

        it('Estado pedido enviado', () => {

            return pedidosService.actualizarEstado(3, "CONFIRMADO", 1, null)
                .then(() => pedidosService.actualizarEstado(3, "EN_PREPARACION", 1, null))
                .then(() => pedidosService.actualizarEstado(3, "ENVIADO", 1, null))
                .then(pedido => {
                    expect(pedido.estado.estadoPedido).toBe("ENVIADO");
                    expect(pedido.historialEstados.length).toBe(3);
            });
        })

        it('Cancelar pedido', () => {

            pedidosService.actualizarEstado(4, "CANCELADO", 2, "Quiero cancelar mi pedido porque no me gusta.")
                .then(pedido => {
                    expect(pedido.estado.estadoPedido).toBe("CANCELADO");
                    expect(pedido.historialEstados.length).toBe(1);
                });

        })
    })

    // nuevo
    describe('Obtener pedidos de usuario', () => {
        it('Debería devolver los pedidos mapeados a DTO', () => {
            return pedidosService.obtenerPedidosDeUsuario("68e173b43b1400c7d562e193")
                .then(pedidos => {
                    expect(pedidos.length).toBeGreaterThan(0);
                    expect(pedidos[0]).toBeInstanceOf(PedidoDTO);
                    expect(repoMock.obtenerDe).toHaveBeenCalledWith("68e173b43b1400c7d562e193");
                });
        });
    });
})