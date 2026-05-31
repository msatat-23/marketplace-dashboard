import {apiClient} from "../../../services/api/apiClient";
import type { StoreApplicationDetails } from "../types/store-application-details.types";

type ApiResponse<T> = {
    success: boolean;
    message?: string;
    data: T;
};

type GetStoreApplicationDetailsRequestParams = {
    id: string;
};

type ApproveStoreApplicationRequestParams = {
    id: string;
};

type RejectStoreApplicationRequestParams = {
    id: string;
    rejectionReason: string;
    adminNotes?: string;
};

type RequestStoreApplicationChangesRequestParams = {
    id: string;
    adminNotes: string;
};

export const getStoreApplicationDetailsRequest = async ({
    id,
}: GetStoreApplicationDetailsRequestParams) => {
    return apiClient.get<ApiResponse<StoreApplicationDetails>>(
        `/admin/store-applications/${id}`
    );
};

export const approveStoreApplicationRequest = async ({
    id,
}: ApproveStoreApplicationRequestParams) => {
    return apiClient.patch<ApiResponse<unknown>>(
        `/admin/store-applications/${id}/approve`
    );
};

export const rejectStoreApplicationRequest = async ({
    id,
    rejectionReason,
    adminNotes,
}: RejectStoreApplicationRequestParams) => {
    return apiClient.patch<ApiResponse<unknown>>(
        `/admin/store-applications/${id}/reject`,
        {
            rejectionReason,
            adminNotes,
        }
    );
};

export const requestStoreApplicationChangesRequest = async ({
    id,
    adminNotes,
}: RequestStoreApplicationChangesRequestParams) => {
    return apiClient.patch<ApiResponse<unknown>>(
        `/admin/store-applications/${id}/request-changes`,
        {
            adminNotes,
        }
    );
};