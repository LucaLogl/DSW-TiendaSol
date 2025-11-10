import { FaSearch } from "react-icons/fa";
import { Button } from "@mui/material";
import "./SearchButton.css";

export const SearchButton = ({ onSearch, searchText, disabled }) => {
    return (
        <Button
            variant="outlined"
            className="search-button"
            onClick={() => onSearch(searchText)}
            disabled={disabled}
        >
            <FaSearch className="button-icon" />
            Buscar
        </Button>
    );
};
