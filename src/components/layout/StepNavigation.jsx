const StepNavigation = ({ currentStep, totalSteps, onNext, onPrev }) => {
    return (
        <div className="flex justify-between mt-6">
            <button
                onClick={onPrev}
                disabled={currentStep === 0}
                className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
            >
                Previous
            </button>

            <button
                onClick={onNext}
                className="px-4 py-2 bg-primary text-white rounded"
            >
                {currentStep === totalSteps - 1 ? "Submit" : "Next"}
            </button>
        </div>
    );
};

export default StepNavigation;