const SubmitButton = ({ text, handle, className }) => {
    return (
        <button
            type="submit"
            className={className}
            onClick={handle}
        >
            {text}
        </button>
    );
};

export default SubmitButton;