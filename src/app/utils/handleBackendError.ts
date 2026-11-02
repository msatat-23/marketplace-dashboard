import axios from "axios";
import type { AppErrorResponse } from "../types/authTypes";

export const handleBackendError = (error: unknown): string => {

    console.log(error);

    if (axios.isAxiosError<AppErrorResponse>(error)) {

        if (error.response?.data?.message) {
            return error.response.data.message;
        }

        return error.message;
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "حدث خطأ غير معروف.";
};