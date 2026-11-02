import type { ForgotPasswordApiResponse, ForgotPasswordValues, LoginApiResponse, LogoutApiResponse, LogoutFormValues, ResetPasswordResponse, ResetPasswordValues, VerifyResetCodeApiResponse, VerifyResetPasswordValues } from "../../../app/types/authTypes";
import { apiClient } from "../../../services/api/apiClient";
import type { LoginFormValues } from "../schemas/loginSchema";
import { apiRoutes } from "./apiRoutes";


export const loginRequest = async (values: LoginFormValues) => {
    const response = await apiClient.post<LoginApiResponse>(apiRoutes.LOGIN, values);
    return response.data;
};

export const logoutRequest = async (values: LogoutFormValues) => {
    const response = await
        apiClient.post<LogoutApiResponse>(apiRoutes.LOGOUT, values);
    return response.data;
}
export const passwordResetApi = {
    forgotPassword: async (values: ForgotPasswordValues) => {
        const { data } = await
            apiClient.post<ForgotPasswordApiResponse>(apiRoutes.FORGOT_PASSWORD, values);
        return data;
    },

    verifyResetCode: async (values: VerifyResetPasswordValues) => {
        const { data } = await
            apiClient.post<VerifyResetCodeApiResponse>(apiRoutes.VERIFY_RESET_CODE, values);
        return data;
    },

    resetPassword: async (values: ResetPasswordValues) => {
        const { data } = await
            apiClient.post<ResetPasswordResponse>(apiRoutes.RESET_PASSWORD, values);
        return data;
    },
};