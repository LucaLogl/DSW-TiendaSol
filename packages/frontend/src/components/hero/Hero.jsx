import React, {useEffect, useState} from "react";
import "./Hero.css"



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
        <section className={`hero-section ${isVisible ? 'visible' : ''}`} aria-labelledby="hero-heading">
            <div className="hero-background" aria-hidden="true"></div>
            <div className="hero-background-fill" aria-hidden="true"></div>
            <div className="hero-content-wrapper">
                <div className="hero-content">
                    <h1 id="hero-heading">¡Bienvenido a TiendaSol!</h1>
                    <p>Los mejores productos al mejor precio</p>
                </div>
            </div>
        </section>
    );
};

export default Hero;