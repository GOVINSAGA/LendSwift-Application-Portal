import { useState } from "react";
import { steps } from "../../constants/stepRegistry";
import ProgressBar from "./ProgressBar";
import StepNavigation from "./StepNavigation";

const Wizard = () => {
    const [currentStep, setCurrentStep] = useState(0);

    const CurrentComponent = steps[currentStep].component;

    const nextStep = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep((prev) => prev + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep((prev) => prev - 1);
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6">
            <ProgressBar currentStep={currentStep} steps={steps} />

            <div className="mt-6">
                <CurrentComponent />
            </div>

            <StepNavigation
                currentStep={currentStep}
                totalSteps={steps.length}
                onNext={nextStep}
                onPrev={prevStep}
            />
        </div>
    );
};

export default Wizard;