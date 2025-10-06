// ====================================================================
// === 1. MOCKING DE DEPENDENCIAS (Debe ir al inicio del archivo) ===
// ====================================================================

// --- Mocks para Servicios/Repositorios que ProductosService NO DEBE TESTEAR (Singletons anidados) ---
// Esto resuelve el "TypeError: Cannot read properties of undefined (reading 'instance')"
jest.mock("../repository/PedidosRepository.js", () => ({
    PedidosRepository: { instance: jest.fn(() => ({})) }
}));
jest.mock("../services/services/EstadoPedidosService.js", () => ({
    EstadoPedidosService: { instance: jest.fn(() => ({})) }
}));
jest.mock("../services/factories/PedidosFactory.js", () => ({
    PedidosFactory: { instance: jest.fn(() => ({})) }
}));
jest.mock("../services/services/PedidosService.js");
jest.mock("../services/services/NotificacionService.js");

// --- Mocks para Repositorios CLAVE (Usuarios y Productos) ---

// Definimos los objetos mockeados que serán devueltos por .instance()
const mockRepoProductos = {
    agregar: jest.fn(),
    obtenerPorID: jest.fn(),
    obtenerProductosDeVendedor: jest.fn(),
    actualizarStock: jest.fn(productos => Promise.resolve(productos)),
    existe: jest.fn(),
    defaultSize: 10, // Propiedad utilizada en el test de paginación
};

const mockRepoUsuarios = {
    obtenerPorID: jest.fn(),
    agregar: jest.fn()
};

// Reemplazamos la importación/inicialización real con nuestros mocks
jest.mock("../repository/ProductosRepository.js", () => ({
    ProductosRepository: {
        instance: jest.fn(() => mockRepoProductos)
    }
}));
jest.mock("../repository/UsuariosRepository.js", () => ({
    UsuariosRepository: {
        instance: jest.fn(() => mockRepoUsuarios)
    }
}));


// ====================================================================
// === 2. IMPORTS REALES Y TEST SUITE ===
// ====================================================================

import { ProductosService } from "../services/services/ProductosService.js";
import { Producto } from "../domain/Producto.js";
import { Usuario } from "../domain/usuario/Usuario.js";

describe("ProductosService", () => {
    let service;
    let vendedorMock;
    let productoExistenteMock;
    let productoData;
    let toDTOSpy; // Usamos un spy para controlar y limpiar el contador de toDTO

    beforeEach(() => {
        jest.clearAllMocks();

        // 1. Instanciar el servicio (usará los mocks definidos arriba)
        service = ProductosService.instance();

        // 2. Crear objetos de dominio controlados
        vendedorMock = new Usuario({
            id: "u1", // ID fijo del vendedor
            nombre: "Juan Vendedor",
            email: "juan@ventas.com",
            tipo: "VENDEDOR"
        });

        productoExistenteMock = new Producto(
            vendedorMock,
            "Sillón Clásico",
            "Sillón de cuero negro",
            "Sillón elegante",
            ["Muebles"],
            150000,
            "ARS",
            20,
            ["sillon1.jpg"]
        );
        productoExistenteMock.id = "p101"; // ID fijo del producto

        // 3. Mockear/Spy de toDTO para controlar la salida y el contador
        productoData = { id: "p101", nombre: "Sillón Clásico DTO", precio: 150000 };
        toDTOSpy = jest.fn(producto => ({
            ...productoData,
            nombre: producto.nombre
        }));
        service.toDTO = toDTOSpy; // Reemplazamos el método en la instancia

        // 4. Configurar el comportamiento general de los mocks

        // Simular obtención de usuario: devuelve el mock o null
        mockRepoUsuarios.obtenerPorID.mockImplementation(id => {
            if (id === vendedorMock.id || id === 1) return Promise.resolve(vendedorMock);
            return Promise.resolve(null);
        });

        // Simular obtención de producto: devuelve el mock o null
        mockRepoProductos.obtenerPorID.mockImplementation(id => {
            if (id === productoExistenteMock.id || id === 1) return Promise.resolve(productoExistenteMock);
            return Promise.resolve(null);
        });

        // Simular la existencia
        mockRepoProductos.existe.mockImplementation(id => {
            return Promise.resolve(id === productoExistenteMock.id);
        });

        // Simular el guardado de un producto
        mockRepoProductos.agregar.mockImplementation(producto => {
            producto.id = "pNew";
            return Promise.resolve(producto);
        });
    });

    // ====================================================================
    // --- Test: crearProducto() ---
    // ====================================================================
    describe('crearProducto()', () => {

        it("debería crear un producto correctamente si el vendedor existe", done => {
            const nuevoProductoData = {
                vendedor: vendedorMock.id,
                nombre: "Silla ergonómica",
                titulo: "Silla de oficina ergonómica",
                descripcion: "Silla ajustable",
                categorias: ["Muebles", "Oficina"],
                precio: 120000,
                moneda: "ARS",
                stock: 30,
                imagenes: ["silla.jpg"]
            };

            service.crearProducto(nuevoProductoData).then(producto => {
                expect(mockRepoUsuarios.obtenerPorID).toHaveBeenCalledTimes(1);
                expect(mockRepoProductos.agregar).toHaveBeenCalledTimes(1);
                expect(producto.nombre).toBe("Silla ergonómica");
                expect(producto.vendedor.nombre).toBe("Juan Vendedor");
                done();
            });
        });
    });

    // ====================================================================
    // --- Test: obtenerPorID(), existeProducto() ---
    // ====================================================================
    describe('obtenerPorID() y existeProducto()', () => {
        it("debería devolver un producto existente por ID", done => {
            service.obtenerPorID("p101").then(producto => {
                expect(mockRepoProductos.obtenerPorID).toHaveBeenCalledWith("p101");
                expect(producto.titulo).toBe("Sillón de cuero negro");
                done();
            });
        });

        it("debería devolver null/error si el producto no existe", () => {
            return expect(service.obtenerPorID("p999")).resolves.toBeFalsy();
        });

        it("debería verificar que un producto existe", done => {
            service.existeProducto("p101").then(result => {
                expect(mockRepoProductos.existe).toHaveBeenCalledWith("p101");
                expect(result).toBe(true);
                done();
            });
        });
    });

    // ====================================================================
    // --- Test: obtenerPorVendedor() ---
    // ====================================================================
    describe("obtenerPorVendedor()", () => {
        const filtrosBase = { idVendedor: "u123", term: "silla" };
        const productosDominioMock = [
            { id: 'p1', nombre: 'Silla A', precio: 100 },
            { id: 'p2', nombre: 'Silla B', precio: 200 }
        ];

        beforeEach(() => {
            // Simular que el repositorio devuelve productos de dominio
            mockRepoProductos.obtenerProductosDeVendedor.mockResolvedValue(productosDominioMock);
        });

        it("debería llamar al repositorio con los filtros y paginación por defecto", done => {
            service.obtenerPorVendedor(filtrosBase, null, null, null).then(resultado => {
                // 1. Verificar la llamada al repositorio con los parámetros correctos
                expect(mockRepoProductos.obtenerProductosDeVendedor).toHaveBeenCalledTimes(1);
                expect(mockRepoProductos.obtenerProductosDeVendedor).toHaveBeenCalledWith(
                    filtrosBase,
                    null,
                    null,
                    null
                );

                // 2. Verificar que se mapea a DTO
                expect(toDTOSpy).toHaveBeenCalledTimes(2);

                // 3. Verificar la estructura de la respuesta y valores por defecto
                expect(resultado).toHaveProperty('page', 1);
                expect(resultado).toHaveProperty('size', mockRepoProductos.defaultSize);
                expect(resultado).toHaveProperty('total', 2);
                expect(resultado.productos.length).toBe(2);
                done();
            });
        });

        it("debería utilizar los parámetros de paginación y ordenamiento provistos", done => {
            const page = 3;
            const size = 50;
            const sort = "precio_desc";

            service.obtenerPorVendedor(filtrosBase, page, size, sort).then(resultado => {
                // 1. Verificar la llamada al repositorio con los parámetros provistos
                expect(mockRepoProductos.obtenerProductosDeVendedor).toHaveBeenCalledWith(
                    filtrosBase,
                    page,
                    size,
                    sort
                );

                // 2. Verificar que los metadatos de paginación reflejan los valores provistos
                expect(resultado).toHaveProperty('page', page);
                expect(resultado).toHaveProperty('size', size);
                done();
            });
        });

        it("debería manejar el caso en que no se encuentran productos", done => {
            // Simular que el repositorio devuelve una lista vacía
            mockRepoProductos.obtenerProductosDeVendedor.mockResolvedValue([]);

            service.obtenerPorVendedor(filtrosBase, 1, 10, null).then(resultado => {
                // 1. Verificar que no se llamó a toDTO
                expect(toDTOSpy).not.toHaveBeenCalled();

                // 2. Verificar la estructura de la respuesta
                expect(resultado.productos).toEqual([]);
                expect(resultado.total).toBe(0);
                done();
            });
        });
    });

    // ====================================================================
    // --- Test: actualizarStock() ---
    // ====================================================================
    describe('actualizarStock()', () => {
        it('debería actualizar el stock y llamar al repositorio', done => {
            const itemProducto = {
                producto: { ...productoExistenteMock, stock: 15 },
                actualizarStock: jest.fn() // Mock del método de ItemPedido
            };

            const items = [itemProducto];

            service.actualizarStock(items).then(() => {
                expect(itemProducto.actualizarStock).toHaveBeenCalledTimes(1);
                expect(mockRepoProductos.actualizarStock).toHaveBeenCalledTimes(1);
                expect(mockRepoProductos.actualizarStock).toHaveBeenCalledWith([itemProducto.producto]);
                done();
            });
        });

        it('debería poder actualizar el stock de múltiples productos', done => {
            const prod1 = { ...productoExistenteMock, id: "p201", stock: 10 };
            const prod2 = { ...productoExistenteMock, id: "p202", stock: 5 };
            const prod3 = { ...productoExistenteMock, id: "p203", stock: 25 };

            const items = [
                { producto: prod1, cantidad: 10, precioUnitario: 10, actualizarStock: jest.fn() },
                { producto: prod2, cantidad: 20, precioUnitario: 12, actualizarStock: jest.fn() },
                { producto: prod3, cantidad: 40, precioUnitario: 11, actualizarStock: jest.fn() }
            ];

            mockRepoProductos.actualizarStock.mockResolvedValue();
            service.actualizarStock(items).then(() => {
                items.forEach(item => {
                    expect(item.actualizarStock).toHaveBeenCalledTimes(1);
                });
                expect(mockRepoProductos.actualizarStock).toHaveBeenCalledTimes(1);
                expect(mockRepoProductos.actualizarStock)
                    .toHaveBeenCalledWith(items.map(i => i.producto));


                done();
            });
        });

        it('no debería fallar si se pasa una lista vacía', done => {
            service.actualizarStock([]).then(resultado => {
                expect(resultado).toBeUndefined();
                expect(mockRepoProductos.actualizarStock).not.toHaveBeenCalled();
                done();
            });
        });
    });
});