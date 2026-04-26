const ErrorMessage = ({ message }) => {
    if (!message) return null;

    return (
        <span className="text-sm text-error" role="alert" aria-live="polite">
            {message}
        </span>
    );
};

export default ErrorMessage;