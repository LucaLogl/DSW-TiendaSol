import React from 'react';
import './Footer.css';
import { AiFillPhone } from 'react-icons/ai';
import { AiFillPushpin } from 'react-icons/ai';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-column">
                    <h3 className="footer-title">TiendaSol</h3>
                    <p className="footer-subtitle">Tu tienda online de confianza</p>
                    <p className="footer-subtitle">Miles de productos</p>
                    <p className="footer-subtitle">al mejor precio</p>
                </div>

                <div className="footer-column">
                    <h4 className="footer-heading">Información</h4>
                    <ul className="footer-links">
                        <li><a href="/sobre-nosotros">Sobre Nosotros</a></li>
                        <li><a href="/terminos">Términos y Condiciones</a></li>
                        <li><a href="/privacidad">Política de Privacidad</a></li>
                        <li><a href="/preguntas">Preguntas Frecuentes</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4 className="footer-heading">Atención al Cliente</h4>
                    <ul className="footer-links">
                        <li><a href="/ayuda">Centro de Ayuda</a></li>
                        <li><a href="/como-comprar">Cómo Comprar</a></li>
                        <li><a href="/pagos">Métodos de Pago</a></li>
                        <li><a href="/envios">Envíos y Entregas</a></li>
                        <li><a href="/devoluciones">Devoluciones</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4 className="footer-heading">Contacto</h4>
                    <ul className="footer-contact">
                        <li>
                            <span className="icon">✉</span>
                            <a href="mailto:info@tiendasol.com">info@tiendasol.com</a>
                        </li>
                        <li>
                            <AiFillPhone className="icon"></AiFillPhone>
                            <a href="tel:+5411123456789">+54 11 1234-5678</a>
                        </li>
                        <li>
                            <AiFillPushpin className="icon"></AiFillPushpin>
                            <span>Buenos Aires, Argentina</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2025 TiendaSol. Todos los derechos reservados.</p>
            </div>
        </footer>
    );
};



export default Footer;