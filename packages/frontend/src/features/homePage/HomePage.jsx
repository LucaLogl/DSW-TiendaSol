import React, { useState, useEffect } from "react";
import Hero from "../../components/homepage/hero/Hero";
import StatsHomePage from "../../components/homepage/statsHomePage/StatsHomePage";
import ProductosGridHomePage from "../../components/homepage/ProductosGridHomePage/ProductosGridHomePage";
import TiendasGridHomePage from "../../components/homepage/tiendasGridHomePage/TiendasGridHomePage";
import { fetchProductosMasVendidos } from "../../services/ProductService.js";
import { getAllVendedores } from "../../services/UsersService.js";

import "./HomePage.css";

const HomePage = () => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [productos, setProductos] = useState([]);
    const [vendedores, setVendedores] = useState([]);
    const [stats, setStats] = useState({ productos: 0, vendedores: 0, ventas: 0 });

    const fetchStats = (productosData, vendedoresData) => {
        const productosArray = Array.isArray(productosData)
            ? productosData
            : productosData?.data || [];

        const vendedoresArray = Array.isArray(vendedoresData)
            ? vendedoresData
            : vendedoresData?.data || [];

        const totalVentas = vendedoresArray.reduce(
            (acc, vendedor) => acc + (vendedor.productosVendidos || 0),
            0
        );

        setStats({
            productos: productosArray.length,
            vendedores: vendedoresArray.length,
            ventas: totalVentas
        });
    };

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });

        // Carga productos y vendedores en paralelo
        Promise.all([fetchProductosMasVendidos(), getAllVendedores()])
            .then(([productosData, vendedoresData]) => {

                const productosArray = Array.isArray(productosData)
                    ? productosData
                    : productosData?.data || [];

                const vendedoresArray = Array.isArray(vendedoresData)
                    ? vendedoresData
                    : vendedoresData?.data || [];

                const topVendedores = vendedoresArray
                    .sort((a, b) => (b.productosVendidos || 0) - (a.productosVendidos || 0))
                    .slice(0, 4);

                setProductos(productosArray);
                setVendedores(topVendedores);

                fetchStats(productosArray, vendedoresArray);
                setIsLoaded(true);
            })
            .catch((err) => console.error("❌ Error al cargar datos iniciales:", err));
    }, []);

    return (
        <div
            className={`home-container ${isLoaded ? "loaded" : ""}`}
            role="main"
            aria-label="Página principal de TiendaSol"
        >
            <Hero />
            <StatsHomePage
                productosCount={stats.productos}
                vendedoresCount={stats.vendedores}
                ventasCount={stats.ventas}
            />
            <ProductosGridHomePage productos={productos} />
            <TiendasGridHomePage vendedores={vendedores} />
        </div>
    );
};

export default HomePage;
