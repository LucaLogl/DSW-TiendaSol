import { notificacionesMock } from '../mockData/Notificaciones.js';

export const getNotificacionesLeidasMock = () =>
    new Promise(resolve => setTimeout(() => resolve(notificacionesMock.filter(n => n.esLeida)), 500));

export const getNotificacionesSinLeerMock = () =>
    new Promise(resolve => setTimeout(() => resolve(notificacionesMock.filter(n => !n.esLeida)), 500));

