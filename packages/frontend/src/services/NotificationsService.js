import { notificacionesMock } from '../mockData/Notificaciones.js';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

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


export const fetchRead=(usuarioId) => {
    return axios
        .get(`${API_BASE_URL}/usuarios/${usuarioId}/notificaciones`, { params: { leida: true } })
        .then((response) => response.data)
        .catch((error) => {
            console.error("Error al obtener las notificaciones leídas:", error);
            throw error;
        });
}

export const fetchUnread=(usuarioId) => {
    return axios
        .get(`${API_BASE_URL}/usuarios/${usuarioId}/notificaciones`, { params: { leida: false } })
        .then((response) => response.data)
        .catch((error) => {
            console.error("Error al obtener las notificaciones sin leer:", error);
            throw error;
        });}

export const fetchUnreadCount=(usuarioId) => {
    return axios
        .get(`${API_BASE_URL}/usuarios/${usuarioId}/notificaciones`, { params: { leida: false } })
        .then((response) => response.data.length)
        .catch((error) => {
            console.error("Error al obtener la cantidad de notificaciones sin leer:", error);
            throw error;
        });
}

export const markAsRead = (notificacionId) => {
    return axios
        .patch(`${API_BASE_URL}/notificaciones/${notificacionId}`, { leida: true })
        .then((response) => response.data)
        .catch((error) => {
            console.error("Error al marcar la notificación como leída:", error);
            throw error;
        });
}