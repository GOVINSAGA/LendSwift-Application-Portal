import { useForm } from "react-hook-form";
import Input from "../components/common/Input";

const Step1 = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    return (
        <form onSubmit={handleSubmit(console.log)}>
            <Input>
                <Input.Label htmlFor="amount">Loan Amount</Input.Label>

                <Input.Field
                    id="amount"
                    type="number"
                    hasError={!!errors.amount}
                    hasHelpText={!errors.amount}
                    {...register("amount", {
                        required: "Amount is required",
                    })}
                />

                {errors.amount ? (
                    <Input.Error id="amount">
                        {errors.amount.message}
                    </Input.Error>
                ) : (
                    <Input.HelpText id="amount">
                        Enter amount in INR
                    </Input.HelpText>
                )}
            </Input>

            <button className="mt-4 px-4 py-2 bg-primary text-white">
                Submit
            </button>
        </form>
    );
};

export default Step1;