import { useState } from "react";
import {SearchButton} from "../searchButton/SearchButton.jsx";
import "./SearchBar.css";

const SearchBar = ({ item, placeholder, onSearch }) => {

    const [searchText, setSearchText] = useState("");

    return (
        <div className="tiendas-search-container">
            {item && (
                <div className="search-field">
                    Buscar {item}
                </div>
            )}


            <div className="tiendas-search">
                <div className="input-wrapper">
                    <input
                        className={"input-text"}
                        type="text"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        placeholder={placeholder}
                    />
                </div>
                <div className="search-button-wrapper">
                    <SearchButton searchText={searchText} onSearch={onSearch} />
                </div>
            </div>
        </div>
    );
};

export default SearchBar;
