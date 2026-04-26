import React from "react";

const RadioGroup = ({
    label, options, name, register, error,
    layout = "horizontal" //default to hirizontal but , accepts "vertical"

}) => {

    const layoutStyles = layout === "vertical" ? "flex-col gap-2" : "flex-row gap-4 flex-wrap";


    return (
        <div className="flex flex-col gap-2">
            {label && (
                <p className="text-sm font-medium text-gray-700">{label}</p>
            )}

            <div className={`flex ${layoutStyles}`}>
                {options.map((opt) => (
                    <label key={opt.value} className="flex items-center gap-2">
                        <input
                            type="radio"
                            value={opt.value}
                            {...register(name)}
                            className="accent-primary"
                        />
                        {opt.label}
                    </label>
                ))}
            </div>

            {error && (
                <span className="text-sm text-error" role="alert">
                    {error}
                </span>
            )}
        </div>
    );
};

export default RadioGroup;