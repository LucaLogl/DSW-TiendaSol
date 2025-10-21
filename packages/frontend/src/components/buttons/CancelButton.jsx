const CancelButton = ({ text, handle, className }) => {
    return (
        <button
            type="cancel"
            className={className}
            onClick={handle}
        >
            {text}
        </button>
    );
};

export default CancelButton;