// Mock PedidosRepository
import {ItemPedido} from "../domain/pedido/ItemPedido.js";
import { ObjectId } from "mongodb";

const mockRepoPedidos = {
    agregar: jest.fn(),
    existe: jest.fn(),
    obtenerPorID: jest.fn(),
    actualizar: jest.fn(),
    obtenerDe: jest.fn(),
    obtenerCantPedidosDe: jest.fn()
};

// Mock de la clase PedidosRepository para devolver nuestro objeto mock
jest.mock("../repository/PedidosRepository.js", () => ({
    PedidosRepository: {
        instance: jest.fn(() => mockRepoPedidos)
    }
}));

// Mock UsuariosService
const mockUsuariosService = {
    obtenerPor: jest.fn()
};

// Mock PedidosFactory
const mockFactory = {
    crearItems: jest.fn(),
    instanciarPedido: jest.fn()
};

// Mock PedidosFactory
jest.mock("../services/factories/PedidosFactory.js", () => ({
    PedidosFactory: {
        instance: jest.fn(() => mockFactory)
    }
}));

// ====================================================================
// === IMPORTS reales
// ====================================================================
import { PedidosService } from "../services/services/PedidosService.js";
import { PedidoDTO } from "../presentation/PedidoDTO.js";
import {Producto} from "../domain/Producto.js";
import {productosService} from "../services/factories/ServiceFactory.js";

// ====================================================================
// === TESTS
// ====================================================================
describe("PedidosService", () => {
    let service;
    let compradorMock;
    let vendedorMock;
    let pedidoAux;
    let productoMock;

    beforeEach(() => {
        jest.clearAllMocks();

        const compradorIdMock = {
            equals: function (other) { return this === other; }
        };

        const vendedorIdMock = {
            equals: function (other) { return this === other; }
        };

        compradorMock = {
            _id: compradorIdMock,
            nombre: "Comprador Test",
            tipo: "COMPRADOR"
        };

        vendedorMock = {
            _id: vendedorIdMock,
            nombre: "Vendedor Test",
            tipo: "VENDEDOR"
        };

        pedidoAux = {
            id: "p1",
            comprador: compradorMock._id,
            vendedor: vendedorMock._id,
            items: [],
            moneda: "PESOS_ARG",
            direccionEntrega: {
                calle: "Siempre Viva",
                altura: 742,
                codigoPostal: "1234",
                coordenadas: { lat: -34.6, lon: -58.38 },
                ubicacion: { ciudad: "Springfield", provincia: "Ohio", pais: "USA" }
            },
            estado: { estadoPedido: "PENDIENTE" },
            historialEstados: [],
            actualizarEstado: jest.fn()
        };

        // Mocks de comportamiento
        mockUsuariosService.obtenerPor.mockImplementation(id => {
            if (id === compradorMock._id) return Promise.resolve(compradorMock);
            if (id === vendedorMock._id) return Promise.resolve(vendedorMock);
            return Promise.resolve(null);
        });

        mockRepoPedidos.agregar.mockImplementation(pedido => ({ ...pedido, id: "pNEW" }));
        mockRepoPedidos.existe.mockImplementation(id => Promise.resolve(id === "p1"));
        mockRepoPedidos.obtenerPorID.mockImplementation(id => Promise.resolve(id === "p1" ? pedidoAux : null));
        mockRepoPedidos.actualizar.mockImplementation(p => Promise.resolve({ ...p, actualizado: true }));
        mockRepoPedidos.obtenerDe.mockResolvedValue([pedidoAux]);
        mockRepoPedidos.obtenerCantPedidosDe.mockResolvedValue(1);
        productosService.actualizarStock = jest.fn().mockResolvedValue(true);

        productoMock = new Producto(
            vendedorMock,
            "Sillón Clásico",
            "Sillón de cuero negro",
            ["Muebles"],
            150000,
            "ARS",
            20,
            ["img.jpg"]
        );
        productoMock._id = new ObjectId("6907c270b916740038f492f7");

        const item1 = new ItemPedido(productoMock, 1, 150000);

        mockFactory.crearItems.mockResolvedValue([item1]);
        mockFactory.instanciarPedido.mockImplementation(({ items, ...rest }) => ({
            ...pedidoAux,
            ...rest,
            items // asigna los ítems recibidos
        }));

        service = new PedidosService(mockUsuariosService, productosService);
        service.pedidosRepository = mockRepoPedidos;
        service.pedidosFactory = mockFactory;
    });

    // =====================================================
    // CREAR PEDIDO
    // =====================================================

    describe("Crear pedido", () => {
        it("Debería crear un pedido correctamente", () => {

            const pedidoData = {
                comprador: compradorMock._id,
                vendedor: vendedorMock._id,
                moneda: "PESOS_ARG",
                items: []
            };

            return service.crearPedido(pedidoData)
                .then(pedido => {
                    expect(pedido).toBeTruthy();
                    expect(pedido.items.length).toBe(1);
                    expect(mockRepoPedidos.agregar).toHaveBeenCalled();
                });
        });
    });

    // =====================================================
    // OBTENER POR ID
    // =====================================================

    describe("Obtener pedido por ID", () => {

        it("Debería recibir el pedido si existe", () => {
            return service.obtenerPedidoPorID("p1")
                .then(pedido => {
                    expect(pedido).toBeTruthy();
                    expect(pedido.id).toBe("p1");
            });
        });

        it("Debería devolver null si no existe", () => {
            mockRepoPedidos.obtenerPorID.mockResolvedValueOnce(null);

            return service.obtenerPedidoPorID(999).then(pedido => {
                expect(pedido).toBeNull();
            });
        });

    });

    // =====================================================
    // ACTUALIZAR ESTADO
    // =====================================================

    describe("Cambiar estado", () => {

        it("Confirmar pedido", () => {
            return service.actualizarEstado("p1", "CONFIRMADO", compradorMock._id, null)
                .then(pedido => {
                    expect(pedido.actualizado).toBe(true);
                    expect(mockRepoPedidos.actualizar).toHaveBeenCalled();
                });
        });

        it("Pedido en preparación", () => {
            return service.actualizarEstado("p1", "CONFIRMADO", compradorMock._id, null)
                .then(() => service.actualizarEstado("p1", "EN_PREPARACION", compradorMock._id, null))
                .then(pedido => {
                    expect(pedido.actualizado).toBe(true);
                });
        });

        it("Pedido enviado", () => {
            return service.actualizarEstado("p1", "ENVIADO", compradorMock._id, null)
                .then(pedido => {
                    expect(pedido.actualizado).toBe(true);
                });
        });

        it("Cancelar pedido", () => {
            return service.actualizarEstado("p1", "CANCELADO", compradorMock._id, "Porque sí")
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
            return service.obtenerPedidosDeUsuario(vendedorMock._id)
                .then(pedidos => {
                    expect(pedidos.length).toBe(1);
                    expect(pedidos[0]).toBeInstanceOf(PedidoDTO);
                    expect(mockRepoPedidos.obtenerDe).toHaveBeenCalledWith(vendedorMock._id, undefined);
                });
        });

    });

});
