// ====================================================================
// === MOCKS de repositorios y servicios dependientes
// ====================================================================

// Mock UsuariosService
const mockUsuariosService = {
    obtenerPor: jest.fn()
};

// Mock ProductosRepository
const mockRepoProductos = {
    agregar: jest.fn(),
    obtenerPorID: jest.fn(),
    obtenerProductosDeVendedor: jest.fn(),
    actualizarStock: jest.fn(() => Promise.resolve()),
    existe: jest.fn()
};

// Mock de la clase ProductosRepository para devolver nuestro objeto mock
jest.mock("../repository/ProductosRepository.js", () => ({
    ProductosRepository: {
        instance: jest.fn(() => mockRepoProductos)
    }
}));

// ====================================================================
// === IMPORTS reales
// ====================================================================
import { ProductosService } from "../services/services/ProductosService.js";
import { Producto } from "../domain/Producto.js";

describe("ProductosService", () => {
    let service;
    let vendedorMock;
    let productoExistenteMock;

    beforeEach(() => {
        jest.clearAllMocks();

        // Se crea la instancia REAL pero con repositorios mockeados
        service = new ProductosService(mockUsuariosService);

        // Mock de vendedor como DTO (usar _id)
        vendedorMock = {
            _id: "u1",
            nombre: "Juan Vendedor",
            tipo: "VENDEDOR"
        };

        productoExistenteMock = new Producto(
            vendedorMock._id,
            "Sillón Clásico",
            "Sillón de cuero negro",
            ["Muebles"],
            150000,
            "ARS",
            20,
            ["img.jpg"]
        );
        productoExistenteMock._id = "p101";

        // Mocks de comportamiento
        mockUsuariosService.obtenerPor.mockResolvedValue(vendedorMock);

        mockRepoProductos.obtenerPorID.mockImplementation(id => {
            return id === "p101"
                ? Promise.resolve(productoExistenteMock)
                : Promise.resolve(null);
        });

        mockRepoProductos.existe.mockImplementation(id => Promise.resolve(id === "p101"));

        mockRepoProductos.agregar.mockImplementation(producto => {
            producto._id = "pNEW";
            return Promise.resolve(producto);
        });
    });

    // ============================================================
    // === crearProducto()
    // ============================================================
    describe("crearProducto()", () => {
        it("debería crear un producto correctamente si el vendedor existe", async () => {
            const body = {
                vendedor: vendedorMock._id, // usar _id
                nombre: "Silla ergonómica",
                descripcion: "Silla ajustable",
                categorias: ["Muebles"],
                precio: 1200,
                moneda: "ARS",
                stock: 10,
                imagenes: ["silla.jpg"]
            };

            const producto = await service.crearProducto(body);

            console.log("CALL:", mockUsuariosService.obtenerPor.mock.calls);
            expect(mockUsuariosService.obtenerPor).toHaveBeenCalledWith("u1");

            expect(mockRepoProductos.agregar).toHaveBeenCalledTimes(1);
            expect(producto.nombre).toBe("Silla ergonómica");
            expect(producto.cantInicial).toBe(10);
            expect(producto.vendedor).toBe("u1");
        });
    });

    // ============================================================
    // === obtenerPorID y existeProducto
    // ============================================================
    describe("obtenerPorID() y existeProducto()", () => {
        it("debería devolver el producto si existe", async () => {
            const producto = await service.obtenerPorID("p101");

            expect(mockRepoProductos.obtenerPorID).toHaveBeenCalledWith("p101");
            expect(producto.descripcion).toBe("Sillón de cuero negro");
        });

        it("debería retornar null si no existe", async () => {
            const producto = await service.obtenerPorID("p999");
            expect(producto).toBeNull();
        });

        it("debería verificar que existe un producto", async () => {
            const result = await service.existeProducto("p101");
            expect(result).toBe(true);
        });
    });

    // ============================================================
    // === actualizarStock()
    // ============================================================
    describe("actualizarStock()", () => {
        it("debería ejecutar actualizarStock en cada item y llamar al repo", async () => {
            const item = {
                producto: { ...productoExistenteMock, stock: 10 },
                actualizarStock: jest.fn()
            };

            await service.actualizarStock([item]);

            expect(item.actualizarStock).toHaveBeenCalledTimes(1);
            expect(mockRepoProductos.actualizarStock).toHaveBeenCalledWith([item.producto]);
        });

        it("debería actualizar múltiples ítems", async () => {
            const items = [
                { producto: { _id: "p1", stock: 10 }, actualizarStock: jest.fn() },
                { producto: { _id: "p2", stock: 5 }, actualizarStock: jest.fn() },
                { producto: { _id: "p3", stock: 1 }, actualizarStock: jest.fn() }
            ];

            await service.actualizarStock(items);

            items.forEach(i => {
                expect(i.actualizarStock).toHaveBeenCalledTimes(1);
            });

            expect(mockRepoProductos.actualizarStock).toHaveBeenCalledWith(
                items.map(x => x.producto)
            );
        });
    });
});
