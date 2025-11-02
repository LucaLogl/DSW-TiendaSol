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

export const fetchUnread=(usuarioId) => {
    return axios
        .get(`${API_BASE_URL}/usuario/${usuarioId}/notificaciones`, { params: { leida: false } })
        .then((response) => response.data)
        .catch((error) => {
            console.error("Error al obtener las notificaciones sin leer:", error);
            throw error;
        });}
