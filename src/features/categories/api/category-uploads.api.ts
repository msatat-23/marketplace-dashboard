import { apiClient } from "../../../services/api/apiClient";
import type {
    ConfirmUploadPayload,
    ConfirmUploadResponse,
    SignUploadPayload,
    SignUploadResponse,
} from "../types/categories-uploads.types";

export const signCategoryIconUploadRequest = async (
    payload: SignUploadPayload
) => {
    const response = await apiClient.post<SignUploadResponse>(
        "/uploads/sign",
        payload
    );

    return response.data;
};

export const confirmCategoryIconUploadRequest = async (
    payload: ConfirmUploadPayload
) => {
    const response = await apiClient.post<ConfirmUploadResponse>(
        "/uploads/confirm",
        payload
    );

    return response.data;
};

export const deleteCategoryIconRequest = async (categoryId: string) => {
    const response = await apiClient.delete(`/uploads/${categoryId}/icon`);
    return response.data;
};