import { useState, type ReactNode } from "react";
import { PasswordResetContext, type PasswordResetCurrentStep } from "./password-reset-context";



interface PasswordResetProviderProps {
    children: ReactNode;
};


export default function PasswordResetContextProvider({ children }: PasswordResetProviderProps) {

    const [phone, setPhone] =
        useState<string | null>(null);

    const [resetToken, setResetToken] =
        useState<string | null>(null);

    const [currentStep, setCurrentStep] =
        useState<PasswordResetCurrentStep>("phone");

    const clearPasswordResetState = () => {
        setPhone(null);
        setResetToken(null);
        setCurrentStep("phone");
    };


    return <PasswordResetContext.Provider
        value={{
            phone,
            resetToken,
            currentStep,
            setPhone,
            setResetToken,
            setCurrentStep,
            clearPasswordResetState
        }}>
        {children}
    </PasswordResetContext.Provider>
};