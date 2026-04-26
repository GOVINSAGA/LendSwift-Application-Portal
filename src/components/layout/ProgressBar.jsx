const ProgressBar = ({ currentStep, steps }) => {
    return (
        <div className="flex justify-between mb-6">
            {steps.map((step, index) => (
                <div
                    key={step.id}
                    className={`text-sm ${index === currentStep ? "text-primary font-bold" : "text-gray-400"
                        }`}
                >
                    {step.name}
                </div>
            ))}
        </div>
    );
};

export default ProgressBar;