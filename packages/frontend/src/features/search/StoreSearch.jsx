import TiendasSearchBar from "../../components/storeSearch/tiendasSearchBar/TiendasSearchBar.jsx";
import TiendaCard from "../../components/storeSearch/tiendaCard/TiendaCard.jsx";
import { useEffect, useState } from "react";
import Pagination from "../../components/commons/pagination/Pagination.jsx";
import "./Search.css";
import {getAllVendedores} from "../../services/UsersService.js";
import Loader from "../../components/commons/Loader/Loader.jsx";


const StoreSearch = () => {
    const [tiendas, setTiendas] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchText, setSearchText] = useState("");
    const itemsPerPage = 6;
    const [loading, setLoading] = useState(false);

    const totalPages = Math.ceil(tiendas.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = tiendas.slice(indexOfFirstItem, indexOfLastItem);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    const fetchVendedores = () => {
        setLoading(true);
        return getAllVendedores()
            .then((vendedores) => {
                const vendedoresFiltrados = vendedores.filter((vendedor) => vendedor.nombre.toLowerCase().includes(searchText.toLowerCase()));
                setTiendas(vendedoresFiltrados);
                setCurrentPage(1);
            })
            .catch((error) => console.log(error))
            .finally(() => setLoading(false));
    };

    useEffect (() => {
        fetchVendedores();
    }, [searchText]);


    return (
        <div className="store-search-page">
            <div className="store-search">
                <TiendasSearchBar
                    onSearch={(text) => {
                        setSearchText(text);

                    }}
                />
            </div>

            <div className="tiendas-cards">
                {loading ? (
                    <Loader message="Cargando tiendas..." />
                ) : (
                currentItems.map((tienda) => (
                    <TiendaCard key={tienda.id} tienda={tienda} />
                ))
                )}
            </div>

            {totalPages > 1 && (
                <div className="paginacion">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    />
                </div>
            )}
        </div>
    );
};

export default StoreSearch;
