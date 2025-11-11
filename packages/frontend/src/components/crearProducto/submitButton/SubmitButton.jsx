import './SubmitButton.css'
import {FaCheck} from "react-icons/fa";

const SubmitButton = ({ text, handle }) => {
    return (
        <button
            type="submit"
            className={"submit-button"}
            onClick={handle}
        >
            <FaCheck className={"submit-button-icon"} />
            {text}
        </button>
    );
};

export default SubmitButton;