import type { LoginApiResponse, LogoutApiResponse, LogoutFormValues } from "../../../app/types/authTypes";
import { apiClient } from "../../../services/api/apiClient";
import type { LoginFormValues } from "../schemas/loginSchema";



export const loginRequest = async (values: LoginFormValues) => {
    const response = await apiClient.post<LoginApiResponse>("/auth/login", values);
    return response.data;
};

export const logoutRequest = async (values: LogoutFormValues) => {
    const response = await apiClient.post<LogoutApiResponse>("/logout", values);
    return response.data;
}