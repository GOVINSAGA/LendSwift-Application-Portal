import { forwardRef } from "react";

const Select = forwardRef(
  ({ label, options = [], error, id, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={id} className="text-sm font-medium text-gray-700">
            {label}
          </label>
        )}

        <select
          id={id}
          ref={ref}
          aria-invalid={!!error}
          className={`border rounded px-3 py-2 ${
            error ? "border-error" : "border-gray-300"
          }`}
          {...props}
        >
          <option value="">Select...</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {error && (
          <span className="text-sm text-error" role="alert">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

export default Select;