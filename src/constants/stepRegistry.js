import Step1 from "../steps/Step1LoanType";
import Step2 from "../steps/Step2PersonalInfo";
import Step3 from "../steps/Step3KYC";
import Step4 from "../steps/Step4Address";

export const steps = [
    { id: 1, name: "Loan Type", component: Step1 },
    { id: 2, name: "Personal Info", component: Step2 },
    { id: 3, name: "KYC", component: Step3 },
    { id: 4, name: "Address", component: Step4 },
];