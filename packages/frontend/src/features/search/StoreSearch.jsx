import TiendasSearchBar from "../../components/tiendasSearchBar/TiendasSearchBar.jsx";
import TiendaCard from "../../components/tiendaCard/TiendaCard.jsx";
import { useEffect, useState } from "react";
import Pagination from "../../components/pagination/Pagination.jsx"; // 👈 tu componente
import { getVendedores } from "../../services/StoreService.js";
import "./Search.css";

const StoreSearch = () => {
    const [tiendas, setTiendas] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchText, setSearchText] = useState("");
    const itemsPerPage = 6;

    useEffect(() => {
        getVendedores("")
            .then((stores) => setTiendas(stores))
            .catch((error) => console.log(error));
    }, []);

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

    return (
        <div className="store-search-page">
            <div className="store-search">
                <TiendasSearchBar
                    onSearch={(text) => {
                        setSearchText(text);
                        getVendedores(text)
                            .then((stores) => {
                                setTiendas(stores);
                                setCurrentPage(1);
                            })
                            .catch((error) => console.log(error));
                    }}
                />
            </div>

            <div className="tiendas-cards">
                {currentItems.map((tienda) => (
                    <TiendaCard key={tienda.id} tienda={tienda} />
                ))}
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
