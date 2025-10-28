import React, {useEffect, useState} from "react";
import "./Hero.css"

// FALTA REVISAR ESTE, YA QUE ES DIFERENTE AL MAQUETADO


const Hero = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const scrollToProducts = () => {
        const productsSection = document.getElementById('products');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className={`hero-section ${isVisible ? 'visible' : ''}`}>
            <div className="hero-background"></div>
            <div className="hero-background-fill"></div>
            <div className="hero-content-wrapper">
                <div className="hero-content">
                    <h1>¡Bienvenido a TiendaSol!</h1>
                    <p>Los mejores productos al mejor precio</p>
                    <div className="hero-buttons">
                        <a href="/tiendas" className="hero-cta">Ver Tiendas</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;