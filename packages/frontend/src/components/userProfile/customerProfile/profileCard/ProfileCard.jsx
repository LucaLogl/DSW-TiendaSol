import React from 'react';
import './ProfileCard.css';
import {FaCalendar, FaEnvelope, FaPhone} from "react-icons/fa";
import defaultProfile from '../../../../assets/default-profile.png';

const ProfileCard = ({ user }) => (
    <div className="profile-card">
        <div className="profile-header">
            <div className="profile-info">
                <div className="avatar">
                    <img className="avatar-image"
                        src={user.imagenPerfil || defaultProfile}
                        alt={`Avatar de ${user.nombre || 'usuario'}`}
                    />
                </div>
                <div className="user-details">
                    <h2>{user.nombre}</h2>
                    <div className="user-meta">
                        <div className="meta-item">
                            <FaEnvelope size={16} />
                            <span>{user.email}</span>
                        </div>
                        <div className="meta-item">
                            <FaPhone size={16} />
                            <span>{user.telefono}</span>
                        </div>
                        <div className="meta-item">
                            <FaCalendar size={16} className="meta-icon" />
                            <span>Miembro desde {new Date(user.fechaAlta).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="pedidos-section">
                <div className="orders-number">{user.pedidosRealizados}</div>
                <div className="orders-label">Pedidos<br/>realizados</div>
            </div>
        </div>
    </div>
);

export default ProfileCard;