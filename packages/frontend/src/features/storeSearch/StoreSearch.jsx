import SearchBar from "../../components/commons/searchBar/SearchBar.jsx";
import TiendaCard from "../../components/storeSearch/tiendaCard/TiendaCard.jsx";
import { useEffect, useState } from "react";
import Pagination from "../../components/commons/pagination/Pagination.jsx";
import "./StoreSearch.css";
import {getAllVendedores} from "../../services/UsersService.js";
import Loader from "../../components/commons/loader/Loader.jsx";
import TiendasGridHomePage from "../../components/homepage/tiendasGridHomePage/TiendasGridHomePage.jsx";
import {useNavigate} from "react-router-dom";
import {FaStore} from "react-icons/fa";


const StoreSearch = () => {
    const [tiendas, setTiendas] = useState([]);
    const [searchText, setSearchText] = useState("");
    const itemsPerPage = 6;
    const [loading, setLoading] = useState(false);
    const [totalTiendas, setTotalTiendas] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [debouncedSearchText, setDebouncedSearchText] = useState("");

    const navigate = useNavigate();

    const handlePageChange = (page) => {
        if (page < 1) page = 1;
        if (page > totalPages) page = totalPages;

        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };


    const fetchVendedores = () => {
        setLoading(true);
        const filtro = {
            nombre: searchText,
            page: currentPage - 1,
            limit: itemsPerPage
        };
        console.log(filtro);
        return getAllVendedores(filtro)
            .then((res) => {
                setTiendas(res.vendedores || []);
                setTotalTiendas(res.metadata?.total || 0);
                setTotalPages(res.metadata?.totalPages || 0);
            })
            .catch((error) => {
                console.error(error);
                setTiendas([]);
                setTotalTiendas(0);
                setTotalPages(0);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchVendedores();
    }, [currentPage, debouncedSearchText]);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearchText(searchText);
            setCurrentPage(1); // Reset a página 1 cuando cambia la búsqueda
        }, 500);

        return () => clearTimeout(handler);
    }, [searchText]);


    const handleOnVisitar = (vendedor) => {
        navigate(`/productos/${vendedor.id}/search`);
    }

    return (
        <div className="store-search-page">
            <div className="store-search">
                <SearchBar
                    item="tienda"
                    onSearch={(text) => {
                        setSearchText(text);
                        setCurrentPage(1); // Reset a página 1
                    }}
                    placeholder="¿Qué tienda quieres buscar?"
                />
            </div>

            <div className="tiendas-cards">
                {loading ? (
                    <Loader message="Cargando tiendas..." />
                ) : totalTiendas === 0 ? (
                    <div className="no-results">
                        <div className="no-results-icon">
                            <FaStore />
                        </div>
                        <h3>No encontramos tiendas</h3>
                        <p>Intenta con otro término de búsqueda o explora todas las tiendas disponibles.</p>
                    </div>

                ) : (
                    tiendas.map((tienda) => (
                        <TiendaCard key={tienda.id} vendedor={tienda} onVisitar={handleOnVisitar} />
                    ))
                )}
            </div>

            {totalPages > 0 && (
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
