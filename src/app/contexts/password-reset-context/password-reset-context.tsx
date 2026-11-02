import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";

export type PasswordResetCurrentStep = "phone" | "code" | "reset" | null;



export type PasswordResetState = {
    phone: string | null;
    resetToken: string | null;
    currentStep: PasswordResetCurrentStep;
    setPhone: Dispatch<SetStateAction<string | null>>;
    setResetToken: Dispatch<SetStateAction<string | null>>;
    setCurrentStep: Dispatch<SetStateAction<PasswordResetCurrentStep>>;
    clearPasswordResetState: () => void
};

export const PasswordResetContext =
    createContext<PasswordResetState | undefined>(undefined);