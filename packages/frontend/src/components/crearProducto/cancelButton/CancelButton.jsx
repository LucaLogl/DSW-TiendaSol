// CancelButton.jsx
import './CancelButton.css'
import { FaTimes } from "react-icons/fa";

const CancelButton = ({ text, handle }) => {
    return (
        <button
            type="button"
            className="cancel-button"
            onClick={handle}
        >
            <span className="cancel-button-content">
                <FaTimes className="cancel-button-icon" />
                <span className="cancel-button-text">{text}</span>
            </span>
            <span className="cancel-button-wave"></span>
        </button>
    );
};

export default CancelButton;