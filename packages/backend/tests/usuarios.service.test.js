jest.mock("../repository/UsuariosRepository.js", () => ({
    UsuariosRepository: {
        instance: jest.fn(() => ({
            agregar: jest.fn(),
            obtenerPorID: jest.fn(),
            existe: jest.fn(),
            actualizarDireccion: jest.fn()
        }))
    }
}));

jest.mock("../services/services/NotificacionService.js", () => ({
    NotificacionService: {
        instance: jest.fn(() => ({
            obtenerNotisUsuario: jest.fn()
        }))
    }
}));

jest.mock("../services/services/CredencialesService.js", () => ({
    CredencialesService: {
        instance: jest.fn(() => ({

        }))
    }
}));

import { UsuariosService } from "../services/services/UsuariosService.js";
import { Usuario } from "../domain/usuario/Usuario.js";

describe("UsuariosService", () => {
    jest.setTimeout(2000000);
    let service;
    let mockRepo;
    let mockPedidosService;
    let mockProductosService;
    let mockNotificacionService;
    let mockCredencialesService;

    beforeEach(() => {
        mockRepo = {
            agregar: jest.fn(),
            obtenerPorID: jest.fn(),
            existe: jest.fn(),
            actualizarDireccion: jest.fn()
        };

        mockPedidosService = {
            obtenerPedidosDeUsuario: jest.fn(),
            contarPedidosUsuario: jest.fn(),
            obtenerEmail: jest.fn()
        };

        mockProductosService = {
            contarProductosActivosPor: jest.fn(),
            contarProductosVendidosPor: jest.fn(),
            obtenerPorVendedor: jest.fn()
        };

        mockNotificacionService = {
            obtenerNotisUsuario: jest.fn()
        };

        mockCredencialesService = {
            createCredentials: jest.fn(),
            agregarCredencial: jest.fn(),
            obtenerEmailPorIdUsuario: jest.fn()
        };

        service = new UsuariosService();
        service.usuariosRepository = mockRepo;
        service.setPedidosService(mockPedidosService);
        service.setProductosService(mockProductosService);
        service.notificacionService = mockNotificacionService;
        service.credencialesService = mockCredencialesService;
    });

    it("crearUsuario almacena un usuario", done => {
        const body = {
            nombre: "Elin",
            telefono: 123,
            tipo: "COMPRADOR",
            direccion: {
                calle: "A",
                altura: 1,
                codigoPostal: "123",
                ubicacion: { ciudad: "C", provincia: "P", pais: "AR" }
            },
            credenciales: { email: "test@test.com", password: "123456" }
        };

        const fakeUser = new Usuario(body);
        fakeUser._id = "fake-id-123";

        mockRepo.agregar.mockResolvedValue(fakeUser);
        mockCredencialesService.createCredentials.mockResolvedValue({ id: "cred-123" });
        mockCredencialesService.agregarCredencial.mockResolvedValue({ id: "cred-123" });
        // Mock necesario para usuarioToDTO cuando tipo es COMPRADOR
        mockPedidosService.contarPedidosUsuario.mockResolvedValue(0);

        service.crearUsuario(body)
            .then(result => {
                expect(mockRepo.agregar).toHaveBeenCalledTimes(1);
                expect(mockRepo.agregar).toHaveBeenCalledWith(expect.any(Usuario));
                expect(mockCredencialesService.createCredentials).toHaveBeenCalledWith(
                    body.credenciales,
                    fakeUser._id
                );
                done();
            })
            .catch(error => {
                done(error);
            });
    });

    it("debería obtener un usuario por ID", done => {
        const userId = "fake-id-123";
        const fakeUser = new Usuario({
            nombre: "Elin",
            telefono: 123456,
            tipo: "COMPRADOR",
            direccion: {
                calle: "A",
                altura: 1,
                codigoPostal: "123",
                ubicacion: { ciudad: "C", provincia: "P", pais: "AR" }
            }
        });
        fakeUser._id = userId;

        mockRepo.obtenerPorID.mockResolvedValue(fakeUser);
        mockPedidosService.contarPedidosUsuario.mockResolvedValue(5);

        service.obtenerPor(userId)
            .then(result => {
                expect(mockRepo.obtenerPorID).toHaveBeenCalledWith(userId);
                expect(mockPedidosService.contarPedidosUsuario).toHaveBeenCalledWith(userId);
                expect(result).toBeInstanceOf(Object);
                expect(result.nombre).toBe("Elin");
                done();
            })
            .catch(error => {
                done(error);
            });
    });

    it("debería verificar si un usuario existe", done => {
        const userId = "123";
        mockRepo.existe.mockResolvedValue(true);

        service.existeUsuario(userId).then(result => {
            expect(mockRepo.existe).toHaveBeenCalledWith(userId);
            expect(result).toBe(true);
            done();
        });
    });

    it("debería devolver true si el usuario es del tipo esperado", done => {
        const userId = "u1";
        const fakeUser = new Usuario({
            nombre: "Vendedor Test",
            telefono: 123456,
            tipo: "VENDEDOR",
            direccion: {
                calle: "A",
                altura: 1,
                codigoPostal: "123",
                ubicacion: { ciudad: "C", provincia: "P", pais: "AR" }
            }
        });
        fakeUser._id = userId;

        mockRepo.obtenerPorID.mockResolvedValue(fakeUser);

        service.esTipoUsuario(userId, "VENDEDOR")
            .then(result => {
                expect(mockRepo.obtenerPorID).toHaveBeenCalledWith(userId);
                expect(result).toBe(true);
                done();
            })
            .catch(done);
    });

    it("debería devolver false si el usuario no es del tipo esperado", done => {
        const userId = "u2";
        const fakeUser = new Usuario({
            nombre: "Vendedor Test",
            telefono: 123456,
            tipo: "VENDEDOR",
            direccion: {
                calle: "A",
                altura: 1,
                codigoPostal: "123",
                ubicacion: { ciudad: "C", provincia: "P", pais: "AR" }
            }
        });
        fakeUser._id = userId;

        mockRepo.obtenerPorID.mockResolvedValue(fakeUser);

        service.esTipoUsuario(userId, "COMPRADOR")
            .then(result => {
                expect(mockRepo.obtenerPorID).toHaveBeenCalledWith(userId);
                expect(result).toBe(false);
                done();
            })
            .catch(done);
    });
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
                    ubicacion: { ciudad: "caba", estado: "caba", pais: "arg"}
                },
                estado: "PENDIENTE",
                fechaCreacion: "2025-10-05T16:00:00.000Z"
            }
        ];

        mockPedidosService.obtenerPedidosDeUsuario.mockResolvedValue(pedidosMock);

        service.obtenerPedidosDeUsuario(userId)
            .then(result => {
                expect(mockPedidosService.obtenerPedidosDeUsuario).toHaveBeenCalledWith(userId, null);
                expect(result).toEqual(pedidosMock);
                done();
            })
            .catch(done);
    });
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

        mockNotificacionService.obtenerNotisUsuario.mockResolvedValue(notificacionesMock);

        service.obtenerNotisUsuario(userId, false)
            .then(result => {
                expect(mockNotificacionService.obtenerNotisUsuario).toHaveBeenCalledWith(userId, false);
                expect(result).toEqual(notificacionesMock);
                done();
            })
            .catch(done);
    });







});
