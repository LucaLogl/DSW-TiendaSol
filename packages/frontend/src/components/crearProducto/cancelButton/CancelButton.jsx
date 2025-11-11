import './CancelButton.css'
import { FaTimes} from "react-icons/fa";

const CancelButton = ({ text, handle }) => {
    return (
        <button
            type="cancel"
            className={"cancel-button"}
            onClick={handle}
        >
            <FaTimes className={"cancel-button-icon"} />
            {text}
        </button>
    );
};

export default CancelButton;