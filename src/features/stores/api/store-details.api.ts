import { apiClient } from "../../../services/api/apiClient";
import type { StoreDetails } from "../types/store-details.types";
import type { StoreStatus } from "../types/stores.types";

type GetStoreDetailsRequestParams = {
    id: string;
};

type UpdateStoreStatusRequestParams = {
    id: string;
    status: StoreStatus;
};

type UpdateStoreVerificationRequestParams = {
    id: string;
    isVerified: boolean;
};

type ApiResponse<T> = {
    success: boolean;
    message?: string;
    data: T;
};

export const getStoreDetailsRequest = async ({
    id,
}: GetStoreDetailsRequestParams) => {
    const response = await
        apiClient.get<ApiResponse<StoreDetails>>(`/admin/stores/${id}`);
    return response.data;
};

export const updateStoreStatusRequest = async ({
    id,
    status,
}: UpdateStoreStatusRequestParams) => {
    return apiClient.patch<ApiResponse<StoreDetails>>(`/admin/stores/${id}/status`, {
        status,
    });
};

export const updateStoreVerificationRequest = async ({
    id,
    isVerified,
}: UpdateStoreVerificationRequestParams) => {
    return apiClient.patch<ApiResponse<StoreDetails>>(
        `/admin/stores/${id}/verification`,
        {
            isVerified,
        }
    );
};