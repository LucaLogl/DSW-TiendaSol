import { useState } from "react";
import {FaSearch } from "react-icons/fa";
import {Button, TextField} from "@mui/material";
import {SearchButton} from "../buttons/SearchButton.jsx";

const TiendasSearchBar = ({ onSearch }) => {

    const [searchText, setSearchText] = useState("");

    return (
        <div className="tiendas-search">
            <div className="search-field">
                <label className="field-label">Nombre de la tienda</label>
            </div>

            <div className="input-wrapper">
                <TextField
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    fullWidth
                    variant="standard"
                    placeholder="¿Qué tienda quieres buscar?"
                />
            </div>
            <SearchButton searchText={searchText} onSearch={onSearch} />
        </div>
    );
};

export default TiendasSearchBar;
