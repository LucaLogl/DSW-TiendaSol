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

        repoMock = PedidosRepository.instance();
        factoryMock = PedidosFactory.instance();
        estadosService = EstadoPedidosService.instance();
        productosService = ProductosService.instance();
        usuariosService = UsuariosService.instance();

        jest.clearAllMocks();

        // --- Pedido usado en varios tests ---
        const pedidoAux = {
            id: null,
            comprador: { id: 1, nombre: "Comprador Test" },
            vendedor: { id: 2, nombre: "Vendedor Test" },
            items: [
                { producto: { nombre: "Producto de prueba" }, cantidad: 2, precioUnitario: 100 }
            ],
            total: 200,
            moneda: "PESOS_ARG",
            direccionEntrega: { calle: "Falsa", altura: 123 },
            estado: { estadoPedido: "PENDIENTE" },
            historialEstados: [],
            actualizarEstado(estadoObj, cambio) {
                this.estado = estadoObj;
                this.historialEstados.push(cambio);
                return this;
            }
        };

        // ---------- Mocks del repositorio ----------
        repoMock.agregar = jest.fn(p => Promise.resolve({ ...p, id: 100 }));
        repoMock.existe = jest.fn(id => Promise.resolve(id === 1));
        repoMock.obtenerPorID = jest.fn(id => Promise.resolve({ ...pedidoAux, id }));
        repoMock.actualizar = jest.fn(p => Promise.resolve({ ...p, actualizado: true }));

        repoMock.obtenerDe = jest.fn(idUsuario =>
            Promise.resolve([
                { id: "1", comprador: idUsuario, vendedor: "X", items: [], moneda: "PESOS_ARG" }
            ])
        );

        // ---------- Usuario ----------
        usuariosService.obtenerPor = jest.fn(id =>
            Promise.resolve(
                new Usuario({
                    id,
                    nombre: `Usuario ${id}`,
                    email: "test@mail.com",
                    telefono: 123,
                    tipo: "COMPRADOR"
                })
            )
        );

        // ---------- Items ----------
        factoryMock.crearItems = jest.fn(items =>
            Promise.resolve(
                items.map(i =>
                    new ItemPedido(
                        new Producto(null, `Prod ${i.producto}`, "Titulo", "Desc", ["Cat"], 50, "PESOS_ARG", 999, []),
                        i.cantidad,
                        i.precioUnitario
                    )
                )
            )
        );

        // ---------- Dirección ----------
        factoryMock.crearDireccionEntrega = jest.fn(data =>
            Promise.resolve(
                new DireccionEntrega(
                    data.calle,
                    data.altura,
                    data.piso,
                    data.departamento,
                    data.codigoPostal,
                    null
                )
            )
        );

        pedidosService = PedidosService.instance();
        pedidosService.pedidosRepository = repoMock;
        pedidosService.pedidosFactory = factoryMock;
        pedidosService.productosService = productosService;
        pedidosService.usuariosService = usuariosService;
        pedidosService.estadoPedidosService = estadosService;
    });

    // =====================================================
    // CREAR PEDIDO
    // =====================================================

    describe("Crear pedido", () => {
        it("Debería crear un pedido correctamente", () => {

            const pedidoData = {
                comprador: 1,
                vendedor: 2,
                moneda: "PESOS_ARG",
                items: [
                    { producto: "A", cantidad: 2, precioUnitario: 2500 },
                    { producto: "B", cantidad: 1, precioUnitario: 3000 }
                ],
                direccionEntrega: {
                    calle: "Siempre Viva",
                    altura: 742,
                    codigoPostal: "1234",
                    coordenadas: { lat: -34.6, lon: -58.38 }
                }
            };

            return pedidosService.crearPedido(pedidoData)
                .then(pedido => {
                    expect(pedido).toBeTruthy();
                    expect(pedido.items.length).toBe(2);
                    expect(repoMock.agregar).toHaveBeenCalled();
                });
        });
    });

    // =====================================================
    // OBTENER POR ID
    // =====================================================

    describe("Obtener pedido por ID", () => {

        it("Debería recibir el pedido si existe", () => {
            return pedidosService.obtenerPedidoPorID(3).then(pedido => {
                expect(pedido).toBeTruthy();
                expect(pedido.id).toBe(3);
            });
        });

        it("Debería devolver null si no existe", () => {
            repoMock.obtenerPorID.mockResolvedValueOnce(null);

            return pedidosService.obtenerPedidoPorID(999).then(pedido => {
                expect(pedido).toBeNull();
            });
        });

    });

    // =====================================================
    // ACTUALIZAR ESTADO
    // =====================================================

    describe("Cambiar estado", () => {

        it("Confirmar pedido", () => {
            return pedidosService.actualizarEstado(3, "CONFIRMADO", 1, null)
                .then(pedido => {
                    expect(pedido.actualizado).toBe(true);
                    expect(repoMock.actualizar).toHaveBeenCalled();
                });
        });

        it("Pedido en preparación", () => {
            return pedidosService.actualizarEstado(3, "CONFIRMADO", 1, null)
                .then(() => pedidosService.actualizarEstado(3, "EN_PREPARACION", 1, null))
                .then(pedido => {
                    expect(pedido.actualizado).toBe(true);
                });
        });

        it("Pedido enviado", () => {
            return pedidosService.actualizarEstado(3, "ENVIADO", 1, null)
                .then(pedido => {
                    expect(pedido.actualizado).toBe(true);
                });
        });

        it("Cancelar pedido", () => {
            return pedidosService.actualizarEstado(4, "CANCELADO", 2, "Porque sí")
                .then(pedido => {
                    expect(pedido.actualizado).toBe(true);
                });
        });

    });

    // =====================================================
    // OBTENER PEDIDOS DE USUARIO
    // =====================================================

    describe("Obtener pedidos de usuario", () => {

        it("Debería devolver DTOs", () => {
            return pedidosService.obtenerPedidosDeUsuario("USR123")
                .then(pedidos => {
                    expect(pedidos.length).toBe(1);
                    expect(pedidos[0]).toBeInstanceOf(PedidoDTO);
                    expect(repoMock.obtenerDe).toHaveBeenCalledWith("USR123", undefined);
                });
        });

    });

});
