import { useState } from "react";
import {SearchButton} from "../../commons/searchButton/SearchButton.jsx";
import "./TiendasSearchBar.css";

const TiendasSearchBar = ({ onSearch }) => {

    const [searchText, setSearchText] = useState("");

    return (
        <div className="tiendas-search">
            <div className="search-field">
                <h1 className="field-label-store">Nombre de la tienda</h1>
            </div>

            <div className="input-wrapper">
                <input
                    className={"input-text"}
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="¿Qué tienda quieres buscar?"
                />
            </div>
            <SearchButton searchText={searchText} onSearch={onSearch} />
        </div>
    );
};

export default TiendasSearchBar;
