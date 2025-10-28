import React, { useState, useEffect } from "react";
import Hero from "../../components/hero/Hero";
import StatsHomePage from "../../components/statsHomePage/StatsHomePage";
import ProductosGridHomePage from "../../components/ProductosGridHomePage/ProductosGridHomePage";
import TiendasGridHomePage from "../../components/tiendasGridHomePage/TiendasGridHomePage";
import { productosMock } from "../../mockData/Producto";
import { vendedoresMock } from "../../mockData/Tienda";

import './HomePage.css';

const HomePage = () => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [productos, setProductos] = useState([]);
    const [vendedores, setVendedores] = useState([]);
    const [stats, setStats] = useState({ productos: 0, vendedores: 0, ventas: 0 });

    // Simula fetch de productos usando la data mock
    const fetchProductos = () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(productosMock);
            }, 1000);
        });
    };

    // Simula fetch de vendedores usando la data mock
    const fetchVendedores = () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(vendedoresMock);
            }, 1200);
        });
    };

    // Simula fetch de estadísticas
    const fetchStats = () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    productos: productosMock.length,
                    vendedores: vendedoresMock.length,
                    ventas: 50000
                });
            }, 800);
        });
    };

    useEffect(() => {
        setIsLoaded(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Cargar todos los datos
        fetchProductos().then(setProductos);
        fetchVendedores().then(setVendedores);
        fetchStats().then(setStats);

        //TODO: ?
        return () => {
            console.log('Home component unmounted');
        };
    }, []);

    return (
        <div className={`home-container ${isLoaded ? 'loaded' : ''}`}>
            <Hero />

            <StatsHomePage
                productosCount={stats.productos}
                vendedoresCount={stats.vendedores}
                ventasCount={stats.ventas}
            />

            <ProductosGridHomePage
                productos={productos}
            />

            <TiendasGridHomePage
                vendedores={vendedores}
            />
        </div>
    );
};

export default HomePage;
