import React, { forwardRef } from "react";

const Checkbox = forwardRef(({ label, error, id, ...props }, ref) => {
    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={id} className="flex items-center gap-2 cursor-pointer">
                <input
                    type="checkbox"
                    id={id}
                    ref={ref}
                    className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary"
                    {...props}
                />
                <span className="text-sm text-gray-700">{label}</span>
            </label>

            {error && (
                <span className="text-sm text-error" role="alert">
                    {error}
                </span>
            )}
        </div>
    );
});

Checkbox.displayName = "Checkbox";

export default Checkbox;