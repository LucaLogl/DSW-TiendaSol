import { NotificacionService } from "../services/services/NotificacionService.js";
import { NotificacionDTO } from "../presentation/NotificacionDTO.js";
import { Notificacion } from "../domain/Notificacion.js";

describe("NotificacionService Unit Tests", () => {
    let notificacionService;
    let repoMock;
    let factoryMock;

    const fakeComprador = {
        id: "652fabc1234e56789d012345",
        nombre: "Elin",
        email: "elin@gmail.com",
        tipo: "COMPRADOR"
    };

    const fakeVendedor = {
        id: "752fabc1234e56789d012345",
        nombre: "Juan",
        email: "juan@hotmail.com",
        tipo: "VENDEDOR"
    };

    beforeEach(() => {

        repoMock = {
            agregar: jest.fn(noti => Promise.resolve({ ...noti, id: Math.floor(Math.random() * 1000) })),
            obtenerPorID: jest.fn(),
            actualizar: jest.fn(),
            obtenerNotisUsuario: jest.fn(),
            existe: jest.fn()
        };

        factoryMock = {
            crearSegunEstadoPedido: jest.fn(),
            crearSegunPedido: jest.fn()
        };

        notificacionService = NotificacionService.instance();
        notificacionService.notificacionRepository = repoMock;
        notificacionService.notificacionFactory = factoryMock;
    });

    // --- marcarComoLeida ---
    describe("marcarComoLeida", () => {
        it("debería marcar la notificación como leída", () => {

            const noti = new Notificacion("idPedidoTest", fakeComprador, "mensaje test");
            noti.id = 1;
            noti.leida = false;

            repoMock.obtenerPorID.mockResolvedValue(noti);
            repoMock.actualizar.mockResolvedValue({ ...noti, leida: true });

            return notificacionService.marcarComoLeida(1).then(result => {
                expect(repoMock.obtenerPorID).toHaveBeenCalledWith(1);
                expect(repoMock.actualizar).toHaveBeenCalled();

                expect(result).toBeInstanceOf(NotificacionDTO);
                expect(result.leida).toBe(true);
                expect(result.usuarioDestino).toBe(fakeComprador.nombre);
            });
        });
    });

    // --- notificarUsuarioPorCambioEstado ---
    describe("notificarUsuarioPorCambioEstado", () => {
        it("crea notificaciones para comprador y vendedor", () => {

            const pedido = {
                id: "PED123",
                comprador: fakeComprador,
                vendedor: fakeVendedor
            };

            const notiComprador = new Notificacion("PED123", fakeComprador, "Comprador OK");
            const notiVendedor = new Notificacion("PED123", fakeVendedor, "Vendedor OK");

            factoryMock.crearSegunEstadoPedido
                .mockReturnValueOnce(notiComprador)
                .mockReturnValueOnce(notiVendedor);

            repoMock.agregar
                .mockResolvedValueOnce(notiComprador)
                .mockResolvedValueOnce(notiVendedor);

            return notificacionService.notificarUsuarioPorCambioEstado(pedido, "EN_PREPARACION")
                .then(result => {

                    expect(factoryMock.crearSegunEstadoPedido).toHaveBeenCalledTimes(2);
                    expect(factoryMock.crearSegunEstadoPedido).toHaveBeenCalledWith(pedido, fakeComprador, "EN_PREPARACION");
                    expect(factoryMock.crearSegunEstadoPedido).toHaveBeenCalledWith(pedido, fakeVendedor, "EN_PREPARACION");

                    expect(repoMock.agregar).toHaveBeenCalledTimes(2);
                    expect(result).toEqual([notiComprador, notiVendedor]);
                });
        });
    });

    // --- notificarUsuarioCreacionPedido ---
    describe("notificarUsuarioCreacionPedido", () => {
        it("crea una notificación para el vendedor", () => {

            const pedido = {
                id: "PED456",
                comprador: fakeComprador,
                vendedor: fakeVendedor,
                items: [],
                direccionEntrega: { ubicacion: {} }
            };

            const noti = new Notificacion("PED456", fakeVendedor, "Nuevo pedido");
            factoryMock.crearSegunPedido.mockReturnValue(noti);

            repoMock.agregar.mockResolvedValue({ ...noti, id: 778 });

            return notificacionService.notificarUsuarioCreacionPedido(pedido).then(result => {
                expect(factoryMock.crearSegunPedido).toHaveBeenCalledWith(pedido);
                expect(repoMock.agregar).toHaveBeenCalledTimes(1);
                expect(result.id).toBe(778);
            });
        });
    });

    // --- existeNoti ---
    describe("existeNoti", () => {
        it("retorna true si existe", () => {
            repoMock.existe.mockResolvedValue(true);

            return notificacionService.existeNoti(1).then(existe => {
                expect(repoMock.existe).toHaveBeenCalledWith(1);
                expect(existe).toBe(true);
            });
        });

        it("retorna false si no existe", () => {
            repoMock.existe.mockResolvedValue(false);

            return notificacionService.existeNoti(99).then(existe => {
                expect(repoMock.existe).toHaveBeenCalledWith(99);
                expect(existe).toBe(false);
            });
        });
    });

    // --- obtenerNotisUsuario ---
    describe("obtenerNotisUsuario", () => {
        it("devuelve todas las notificaciones", () => {

            const notis = [
                new Notificacion("A", fakeComprador, "msg1"),
                new Notificacion("B", fakeComprador, "msg2")
            ];

            repoMock.obtenerNotisUsuario.mockResolvedValue(notis);

            return notificacionService.obtenerNotisUsuario(fakeComprador.id).then(result => {
                expect(repoMock.obtenerNotisUsuario).toHaveBeenCalledWith(fakeComprador.id, undefined);
                expect(result.length).toBe(2);

                expect(result[0]).toBeInstanceOf(NotificacionDTO);
                expect(result[0].usuarioDestino).toBe(fakeComprador.nombre);
            });
        });

        it("devuelve solo las no leídas si estadoLeida=false", () => {

            const notis = [new Notificacion("X", fakeComprador, "msg")];
            notis[0].leida = false;

            repoMock.obtenerNotisUsuario.mockResolvedValue(notis);

            return notificacionService.obtenerNotisUsuario(fakeComprador.id, false).then(result => {
                expect(repoMock.obtenerNotisUsuario).toHaveBeenCalledWith(fakeComprador.id, false);
                expect(result.length).toBe(1);
                expect(result[0].leida).toBe(false);
            });
        });
    });

});
