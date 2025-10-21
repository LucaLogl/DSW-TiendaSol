import TiendasSearchBar from "../../components/tiendasSearchBar/TiendasSearchBar.jsx";
import TiendaCard from "../../components/tiendaCard/TiendaCard.jsx";
import {useEffect, useState} from "react";
import {Pagination} from "@mui/material";
import {tiendas} from "../../mockData/Tienda.js";


const StoreSearch = () => {
    /*
    const [tiendas, setTiendas] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3000/usuarios/vendedores")
            .then(res => res.json())
            .then(data => setTiendas(data))
            .catch(err => console.error(err));
    }, []);*/

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = tiendas.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(tiendas.length / itemsPerPage);

    return (
        <>
        <div className="store-search-page">
            <div className="store-search">
                <TiendasSearchBar></TiendasSearchBar>
            </div>
            <div className= "tiendas-cards">
                {currentItems.map(tienda => (
                    <TiendaCard key={tienda.id} tienda={tienda} />
                ))}
            </div>
            <div className="paginacion">
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                    />
            </div>
        </div>
        </>

    )
}

export default StoreSearch;

