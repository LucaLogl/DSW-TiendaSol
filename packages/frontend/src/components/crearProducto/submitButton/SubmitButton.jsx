// SubmitButton.jsx
import './SubmitButton.css'
import { FaCheck } from "react-icons/fa";

const SubmitButton = ({ text, handle, disabled = false }) => {
    return (
        <button
            type="submit"
            className={`submit-button ${disabled ? 'disabled' : ''}`}
            onClick={handle}
            disabled={disabled}
        >
            <span className="submit-button-content">
                <FaCheck className="submit-button-icon" />
                <span className="submit-button-text">{text}</span>
            </span>
            <span className="submit-button-ripple"></span>
        </button>
    );
};

export default SubmitButton;