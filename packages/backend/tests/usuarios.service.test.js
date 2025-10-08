import { UsuariosService } from "../services/services/UsuariosService.js";
import { UsuariosRepository } from "../repository/UsuariosRepository.js";
import { pedidosService } from "../services/services/PedidosService.js";
import { notificacionService } from "../services/services/NotificacionService.js";
import { Usuario } from "../domain/usuario/Usuario.js";

// Mock de dependencias
jest.mock("../repository/UsuariosRepository.js");
jest.mock("../services/services/PedidosService.js");
jest.mock("../services/services/NotificacionService.js");

describe("UsuariosService", () => {
    let service;
    let mockRepo;
    let fakeUser;

    beforeEach(() => {
        mockRepo = {
            agregar: jest.fn(),
            obtenerPorID: jest.fn(),
            existe: jest.fn(),
        };

        UsuariosRepository.instance.mockReturnValue(mockRepo);
        service = new UsuariosService();

        pedidosService.obtenerPedidosDeUsuario = jest.fn();
        notificacionService.obtenerNotisUsuario = jest.fn();

        fakeUser = { nombre: "Elin",
            email: "elin@gmail.com",
            telefono: 123456,
            tipo: "VENDEDOR"
        };
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    // --- crearUsuario ---
    it("debería crear un nuevo usuario usando el repositorio", done => {
        const body = { nombre: "Elin",
            email: "elin@gmail.com",
            telefono: 123456,
            tipo: "COMPRADOR"
        };
        const fakeUsuario = new Usuario(body);

        mockRepo.agregar.mockResolvedValue(fakeUsuario);

        service.crearUsuario(body).then(result => {
            expect(mockRepo.agregar).toHaveBeenCalledTimes(1);
            expect(mockRepo.agregar).toHaveBeenCalledWith(expect.any(Usuario));
            expect(result).toEqual(fakeUsuario);
            done();
        });
    });

    // --- obtenerPor ---
    it("debería obtener un usuario por ID", done => {
        const userId = "123";
        const fakeUser = { id: userId,
                nombre: "Elin",
                email: "elin@gmail.com",
                telefono: 123456,
                tipo: "COMPRADOR"
            };
        mockRepo.obtenerPorID.mockResolvedValue(fakeUser);

        service.obtenerPor(userId).then(result => {
            expect(mockRepo.obtenerPorID).toHaveBeenCalledWith(userId);
            expect(result).toEqual(fakeUser);
            done();
        });
    });

    // --- existeUsuario ---
    it("debería verificar si un usuario existe", done => {
        const userId = "123";
        mockRepo.existe.mockResolvedValue(true);

        service.existeUsuario(userId).then(result => {
            expect(mockRepo.existe).toHaveBeenCalledWith(userId);
            expect(result).toBe(true);
            done();
        });
    });

    // --- esTipoUsuario ---
    it("debería devolver true si el usuario es del tipo esperado", done => {
        const userId = "u1";

        mockRepo.obtenerPorID.mockResolvedValue(fakeUser);

        service.esTipoUsuario(userId, "VENDEDOR").then(result => {
            expect(mockRepo.obtenerPorID).toHaveBeenCalledWith(userId);
            expect(result).toBe(true);
            done();
        })
            .catch(done);
    });

    it("debería devolver false si el usuario no es del tipo esperado", done => {

        mockRepo.obtenerPorID.mockResolvedValue(fakeUser);

        service.esTipoUsuario("u2", "COMPRADOR").then(result => {
            expect(result).toBe(false);
            done();
        })
            .catch(done);
    });

    // --- obtenerPedidosDeUsuario ---
    it("debería obtener pedidos del usuario usando pedidosService", done => {
        const userId = "u123";
        const pedidosMock = [
            {
                id: "652fabcd1234567890abcdef",
                comprador: "652fabc1234e56789d012345",
                vendedor: "672fabc1234e56789d012345",
                moneda: "PESOS_ARG",
                items: [
                    { productoId: "6530abc9876f54321d098765", cantidad: 2 }
                ],
                direccionEntrega: {
                    calle: "Calle Falsa",
                    altura: 123,
                    codigoPostal: "C1234ABC",
                    coordenadas: { lat: -34.6037, lng: -58.3816 }
                },
                estado: "PENDIENTE",
                fechaCreacion: "2025-10-05T16:00:00.000Z"
            }
        ];
        pedidosService.obtenerPedidosDeUsuario.mockResolvedValue(pedidosMock);

        service.obtenerPedidosDeUsuario(userId).then(result => {
            expect(pedidosService.obtenerPedidosDeUsuario).toHaveBeenCalledWith(userId);
            expect(result).toEqual(pedidosMock);
            done();
        });
    });

    // --- obtenerNotisUsuario ---
    it("debería obtener notificaciones del usuario usando notificacionService", done => {
        const userId = "652fabc1234e56789d012345";
        const notificacionesMock = [
            {
                id: "n1",
                usuarioId: "652fabc1234e56789d012345",
                mensaje: "Tu pedido fue enviado",
                estado: "NO_LEIDA",
                fechaAlta: "2025-10-05T16:00:00.000Z",
            },
            {
                id: "n2",
                usuarioId: "652fabc1234e56789d012345",
                mensaje: "Tienes un nuevo mensaje del vendedor",
                estado: "LEIDA",
                fechaAlta: "2025-10-04T12:30:00.000Z",
            }
        ];
        notificacionService.obtenerNotisUsuario.mockResolvedValue(notificacionesMock);

        service.obtenerNotisUsuario(userId, false).then(result => {
            expect(notificacionService.obtenerNotisUsuario).toHaveBeenCalledWith(userId, false);
            expect(result).toEqual(notificacionesMock);
            done();
        });
    });
});
