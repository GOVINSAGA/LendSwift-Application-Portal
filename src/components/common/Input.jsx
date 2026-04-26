import React, { forwardRef } from "react";

/**
 * ==============================
 * 1. Wrapper Component
 * ==============================
 */
const InputWrapper = ({ children, className = "" }) => {
    return <div className={`flex flex-col gap-1 ${className}`}>{children}</div>;
};

/**
 * ==============================
 * 2. Label Component
 * ==============================
 */
const Label = ({ htmlFor, children, className = "" }) => {
    return (
        <label
            htmlFor={htmlFor}
            className={`text-sm font-medium text-gray-700 ${className}`}
        >
            {children}
        </label>
    );
};

/**
 * ==============================
 * 3. Field Component (RHF Ready)
 * ==============================
 */
const Field = forwardRef(
    (
        {
            id,
            type = "text",
            hasError = false,
            hasHelpText = false,
            className = "",
            ...props
        },
        ref
    ) => {
        return (
            <input
                id={id}
                ref={ref}
                type={type}
                aria-invalid={hasError}
                aria-describedby={
                    hasError
                        ? `${id}-error`
                        : hasHelpText
                            ? `${id}-help`
                            : undefined
                }
                className={`border rounded px-3 py-2 focus:outline-none focus:ring-2 transition-colors ${hasError
                    ? "border-error ring-error focus:ring-error"
                    : "border-gray-300 focus:border-primary focus:ring-primary"
                    } ${className}`}
                {...props}
            />
        );
    }
);

Field.displayName = "InputField";

/**
 * ==============================
 * 4. Help Text Component
 * ==============================
 */
const HelpText = ({ id, children, className = "" }) => {
    return (
        <span
            id={`${id}-help`}
            className={`text-xs text-gray-500 ${className}`}
        >
            {children}
        </span>
    );
};

/**
 * ==============================
 * 5. Error Component
 * ==============================
 */
const Error = ({ id, children, className = "" }) => {
    return (
        <span
            id={`${id}-error`}
            className={`text-sm text-error ${className}`}
            role="alert"
            aria-live="polite"
        >
            {children}
        </span>
    );
};

/**
 * ==============================
 * 6. Compound Component Assembly
 * ==============================
 */
const Input = Object.assign(InputWrapper, {
    Label,
    Field,
    HelpText,
    Error,
});

export default Input;