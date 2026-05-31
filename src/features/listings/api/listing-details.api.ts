import { apiClient } from "../../../services/api/apiClient";
import type { ListingDetails } from "../types/listing-details.types";

type ApiResponse<T> = {
    success: boolean;
    message?: string;
    data: T;
};

type GetListingDetailsRequestParams = {
    id: string;
};

type ApproveListingRequestParams = {
    id: string;
    adminNotes?: string;
};

type RejectListingRequestParams = {
    id: string;
    rejectionReason: string;
    adminNotes?: string;
};

export const getListingDetailsRequest = async ({
    id,
}: GetListingDetailsRequestParams) => {
    return apiClient.get<ApiResponse<ListingDetails>>(`/admin/listings/${id}`);
};

export const approveListingRequest = async ({
    id,
    adminNotes,
}: ApproveListingRequestParams) => {
    return apiClient.patch<ApiResponse<unknown>>(`/admin/listings/${id}/approve`, {
        adminNotes,
    });
};

export const rejectListingRequest = async ({
    id,
    rejectionReason,
    adminNotes,
}: RejectListingRequestParams) => {
    return apiClient.patch<ApiResponse<unknown>>(`/admin/listings/${id}/reject`, {
        rejectionReason,
        adminNotes,
    });
};