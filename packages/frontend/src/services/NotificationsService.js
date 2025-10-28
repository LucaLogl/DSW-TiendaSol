import { notificacionesMock } from '../mockData/Notificaciones.js';

// Devuelve las notificaciones leídas de un usuario según su id
export const getNotificacionesLeidasMock = (usuarioId) =>
    new Promise(resolve =>
        setTimeout(() => {
            const filtradas = notificacionesMock.filter(
                n => n.esLeida && normalizarUsuario(n.usuarioDestino) === usuarioId
            );
            resolve(filtradas);
        }, 500)
    );

// Devuelve las notificaciones sin leer de un usuario según su id
export const getNotificacionesSinLeerMock = (usuarioId) =>
    new Promise(resolve =>
        setTimeout(() => {
            const filtradas = notificacionesMock.filter(
                n => !n.esLeida && normalizarUsuario(n.usuarioDestino) === usuarioId
            );
            resolve(filtradas);
        }, 500)
    );

// Función auxiliar para comparar nombres de usuario
const normalizarUsuario = (nombre) =>
    nombre.toLowerCase().replace(/\s+/g, '');
