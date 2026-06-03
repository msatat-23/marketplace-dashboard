import { apiClient } from "../../../services/api/apiClient";
import type {
    AddAdminFormValues,
    CreatedAdmin,
} from "../types/add-admin.types";

type ApiResponse<T> = {
    success: boolean;
    message?: string;
    data: T;
};

type CreateAdminResponse = {
    user: CreatedAdmin;
    message: string;
};

export const createAdminRequest = async (
    payload: AddAdminFormValues
) => {
    return apiClient.post<ApiResponse<CreateAdminResponse>>(
        "/super-admin/admins",
        payload
    );
};