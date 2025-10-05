import { NotificacionService } from "../services/services/NotificacionService.js";
import { NotificacionFactory } from "../services/factories/NotificacionFactory.js";
import { NotificacionRepository } from "../repository/NotificacionRepository.js";
import { NotificacionDTO } from "../presentation/NotificacionDTO.js";
import {Notificacion} from "../domain/Notificacion.js";

describe("NotificacionService Unit Tests", () => {
    let notificacionService;
    let repoMock;
    let factoryMock;

    let fakeComprador = { id: "652fabc1234e56789d012345", nombre: "Elin", email: "elin@gmail.com", tipo: "COMPRADOR" };
    let fakeVendedor = { id: "752fabc1234e56789d012345", nombre: "Juan", email: "juan@hotmail.com", tipo: "VENDEDOR" };

    beforeEach(() => {

        repoMock = {
            agregar: jest.fn(noti => Promise.resolve({ ...noti, id: Math.floor(Math.random() * 1000) })),
            obtenerPorID: jest.fn(id => Promise.resolve({
                id,
                usuarioDestino: fakeComprador,
                leida: false,
                marcarComoLeida() {
                    this.leida = true;
                    this.fechaLeida = new Date();
                    return this;
                }
            })),
            actualizar: jest.fn(noti => Promise.resolve({ ...noti, actualizado: true })),
            obtenerNotisUsuario: jest.fn(),
            existe: jest.fn(id => Promise.resolve(id === fakeComprador.id))
        };

        factoryMock = {
            crearSegunEstadoPedido: jest.fn((pedido, destinatario, estado) => ({
                pedidoId: pedido.id,
                usuarioDestino: destinatario,
                mensaje: `Pedido ${pedido.id} cambió al estado ${estado}`
            })),
            crearSegunPedido: jest.fn(pedido => ({
                pedidoId: pedido.id,
                usuarioDestino: pedido.vendedor.id,
                mensaje: `Pedido nuevo de ${pedido.comprador.nombre}`
            }))
        };

        notificacionService = NotificacionService.instance();
        notificacionService.notificacionRepository = repoMock;
        notificacionService.notificacionFactory = factoryMock;
    });


    // --- marcarComoLeida ---
    describe("Marcar notificacion como leida", () => {
        it("Debería marcar la notificación como leída", () => {
            const noti = {
                idPedido: "652fabcd1234567890abcdef",
                usuarioDestino: fakeComprador,
                leida: false,
                fechaAlta: "2025-10-05T16:00:00.000Z",
                marcarComoLeida() {
                    this.leida = true;
                    this.fechaLeida = new Date();
                    return this;
                }
            };

            repoMock.obtenerPorID.mockResolvedValue(noti);
            repoMock.actualizar.mockResolvedValue({ ...noti, leida: true });

            return notificacionService.marcarComoLeida(1).then(result => {
                expect(repoMock.obtenerPorID).toHaveBeenCalledWith(1);
                expect(repoMock.actualizar).toHaveBeenCalledWith(expect.objectContaining({ leida: true }));
                expect(result.leida).toBe(true);
                expect(result.usuarioDestino).toEqual(fakeComprador.nombre);
                expect(result).toBeInstanceOf(NotificacionDTO);
            });
        });
    });


    // --- notificarUsuarioPorCambioEstado ---
    describe("notificarUsuarioPorCambioEstado", () => {
        it("debería crear notificaciones para comprador y vendedor", () => {
            const pedido = {
                id: "652fabcd1234567890abcdef",
                comprador: fakeComprador.id,
                vendedor: fakeVendedor.id,
                moneda: "PESOS_ARG",
                items: [
                    { productoId: "6530abc9876f54321d098765", cantidad: 2, precioUnitario: 1500 }
                ],
                direccionEntrega: {
                    calle: "Calle Falsa",
                    altura: 123,
                    codigoPostal: "C1234ABC",
                    coordenadas: { lat: -34.6037, lng: -58.3816 }
                },
                estado: "PENDIENTE",
                fechaAlta: "2025-10-05T16:00:00.000Z"
            };

            const notiComprador = {
                idPedido: "6530abc9876f54321d098765",
                usuarioDestino: fakeComprador,
                leida: false,
                mensaje: "Comprador",
                fechaAlta: "2025-10-05T16:00:00.000Z"

            };

            const notiVendedor = {
                idPedido: "6530abc9876f54321d098765",
                usuarioDestino: fakeVendedor,
                leida: false,
                mensaje: "Vendedor",
                fechaAlta: "2025-10-05T16:00:00.000Z"

            };

            factoryMock.crearSegunEstadoPedido
                .mockReturnValueOnce(notiComprador)
                .mockReturnValueOnce(notiVendedor);

            repoMock.agregar
                .mockResolvedValueOnce(notiComprador)
                .mockResolvedValueOnce(notiVendedor);

            return notificacionService.notificarUsuarioPorCambioEstado(pedido, "EN_PREPARACION")
                .then(result => {
                    expect(factoryMock.crearSegunEstadoPedido).toHaveBeenCalledTimes(2);
                    expect(factoryMock.crearSegunEstadoPedido).toHaveBeenNthCalledWith(1, pedido, fakeComprador.id, "EN_PREPARACION");
                    expect(factoryMock.crearSegunEstadoPedido).toHaveBeenNthCalledWith(2, pedido, fakeVendedor.id, "EN_PREPARACION");
                    expect(repoMock.agregar).toHaveBeenCalledTimes(2);
                    expect(result).toEqual([notiComprador, notiVendedor]);
                });
        });
    });


    // --- notificarUsuarioCreacionPedido ---
    describe("notificarUsuarioCreacionPedido", () => {
        it("debería crear una notificación para el vendedor al crearse un pedido", () => {
            const pedido = {
                id: "652fabcd1234567890abcdef",
                comprador: fakeComprador.id,
                vendedor: fakeVendedor.id,
                moneda: "PESOS_ARG",
                items: [
                    { productoId: "6530abc9876f54321d098765", cantidad: 2, precioUnitario: 1500 }
                ],
                direccionEntrega: {
                    calle: "Calle Falsa",
                    altura: 123,
                    codigoPostal: "C1234ABC",
                    coordenadas: { lat: -34.6037, lng: -58.3816 }
                },
                estado: "PENDIENTE",
                fechaAlta: "2025-10-05T16:00:00.000Z"
            };
            const noti = {
                idPedido: "6530abc9876f54321d098765",
                usuarioDestino: fakeComprador,
                leida: false,
                mensaje: "Comprador",
                fechaAlta: "2025-10-05T16:00:00.000Z"

            };
            factoryMock.crearSegunPedido.mockReturnValue(noti);
            repoMock.agregar.mockResolvedValue({ ...noti, id: 123 });

            return notificacionService.notificarUsuarioCreacionPedido(pedido).then(result => {
                expect(factoryMock.crearSegunPedido).toHaveBeenCalledWith(pedido);
                expect(repoMock.agregar).toHaveBeenCalledTimes(1);
                expect(result.id).toBe(123);
                expect(result).toEqual(expect.objectContaining(noti));
            });
        });
    });

    // --- existeNoti ---
    describe("existeNoti", () => {
        it("debería devolver true si la notificación existe", () => {
            repoMock.existe.mockResolvedValue(true);

            return notificacionService.existeNoti(1).then(existe => {
                expect(repoMock.existe).toHaveBeenCalledWith(1);
                expect(existe).toBe(true);
            });
        });

        it("debería devolver false si la notificación no existe", () => {
            repoMock.existe.mockResolvedValue(false);

            return notificacionService.existeNoti(123).then(existe => {
                expect(repoMock.existe).toHaveBeenCalledWith(123);
                expect(existe).toBe(false);
            });
        });
    });

    // --- obtenerNotisUsuario ---
    describe("obtenerNotisUsuario", () => {
        it("debería devolver todas las notificaciones del usuario", () => {
            const notis = [
                {
                    idPedido: "6530abc9876f54321d098765",
                    usuarioDestino: fakeComprador,
                    leida: false,
                    mensaje: "Comprador",
                    fechaAlta: "2025-10-05T16:00:00.000Z"
                },
                {
                    idPedido: "6530abc9876f54321d098765",
                    usuarioDestino: fakeComprador,
                    leida: false,
                    mensaje: "Comprador",
                    fechaAlta: "2025-10-05T16:00:00.000Z"
                }
            ];

            repoMock.obtenerNotisUsuario.mockResolvedValue(notis);

            return notificacionService.obtenerNotisUsuario(fakeComprador.id).then(result => {
                expect(repoMock.obtenerNotisUsuario).toHaveBeenCalledWith(fakeComprador.id, undefined);
                expect(result.length).toBe(2);
                expect(result[0]).toBeInstanceOf(NotificacionDTO);
                expect(result[1]).toBeInstanceOf(NotificacionDTO);
                expect(result[0].usuarioDestino).toBe(fakeComprador.nombre);
                expect(result[1].usuarioDestino).toBe(fakeComprador.nombre);

            });
        });

        it("debería devolver solo las no leídas si se pasa estadoLeida=false", () => {
            const notis = [{ id: 1, usuarioDestino: fakeComprador, leida: false }];
            repoMock.obtenerNotisUsuario.mockResolvedValue(notis);

            return notificacionService.obtenerNotisUsuario(fakeComprador.id, false).then(result => {
                expect(repoMock.obtenerNotisUsuario).toHaveBeenCalledWith(fakeComprador.id, false);
                expect(result.length).toBe(1);
                expect(result[0].leida).toBe(false);
            });
        });
    });
});
