import { notificacionesMock } from '../mockData/Notificaciones.js';

export const getNotificacionesLeidasMock = (usuarioId) =>
    new Promise(resolve =>
        setTimeout(() => {
            const filtradas = notificacionesMock.filter(
                n => n.esLeida && n.usuarioDestino.id === usuarioId
            );
            resolve(filtradas);
        }, 500)
    );

export const getNotificacionesSinLeerMock = (usuarioId) =>
    new Promise(resolve =>
        setTimeout(() => {
            const filtradas = notificacionesMock.filter(
                n => !n.esLeida && n.usuarioDestino.id === usuarioId
            );
            resolve(filtradas);
        }, 500)
    );
