import React, { useState, useEffect } from "react";
import Hero from "../../components/homepage/hero/Hero";
import StatsHomePage from "../../components/homepage/statsHomePage/StatsHomePage";
import ProductosGridHomePage from "../../components/homepage/ProductosGridHomePage/ProductosGridHomePage";
import TiendasGridHomePage from "../../components/homepage/tiendasGridHomePage/TiendasGridHomePage";
import { fetchProductosMasVendidos } from "../../services/ProductService.js";
import { productosMock } from "../../mockData/Producto";
import { vendedoresMock } from "../../mockData/Tienda";

import './HomePage.css';

const HomePage = () => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [productos, setProductos] = useState([]);
    const [vendedores, setVendedores] = useState([]);
    const [stats, setStats] = useState({ productos: 0, vendedores: 0, ventas: 0 });


    const fetchBestProducts = () => {
        fetchProductosMasVendidos()
            .then(data => {
                setProductos(data);
            } )
            .catch(err => console.error(err));
    };

    // Simula fetch de vendedores usando la data mock
    const fetchVendedores = () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const topVendedores = vendedoresMock
                    .sort((a, b) => b.stats.totalSales - a.stats.totalSales) // Orden descendente por ventas
                    .slice(0, 4); // Tomar los primeros 4
                resolve(topVendedores);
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
        fetchBestProducts();
        fetchVendedores().then(setVendedores);
        fetchStats().then(setStats);

    }, []);

    return (
        <div className={`home-container ${isLoaded ? 'loaded' : ''}`} role="main" aria-label="Página principal de TiendaSol">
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
