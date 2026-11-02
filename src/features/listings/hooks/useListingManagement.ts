import { useMutation, useQueryClient } from "@tanstack/react-query";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import {
    approveListingRequest,
    rejectListingRequest,
} from "../api/listing-details.api";

type UseListingManagementParams = {
    listingId: string;
    onSuccess?: () => Promise<void> | void;
};

type RejectListingPayload = {
    rejectionReason: string;
    adminNotes?: string;
};

type ApproveListingPayload = {
    adminNotes?: string;
};


export const useListingManagement = (
    {
        listingId,
        onSuccess,
    }: UseListingManagementParams) => {

    const queryClient = useQueryClient();

    const approveMutation = useMutation(
        {
            mutationFn: async (payload: ApproveListingPayload) => {
                const res = await approveListingRequest({
                    id: listingId,
                    adminNotes: payload.adminNotes,
                });
                return res.data;
            },
            onSuccess: async () => {
                await queryClient.invalidateQueries({
                    queryKey: ["admin-listing-details", listingId],
                });

                if (onSuccess) {
                    await onSuccess();
                }
            },
        });

    const rejectMutation = useMutation(
        {
            mutationFn: async (payload: RejectListingPayload) => {
                const res = await rejectListingRequest({
                    id: listingId,
                    rejectionReason: payload.rejectionReason,
                    adminNotes: payload.adminNotes,
                });
                return res.data;
            },
            onSuccess: async () => {
                await queryClient.invalidateQueries({
                    queryKey: ["admin-listing-details", listingId],
                });

                if (onSuccess) {
                    await onSuccess();
                }
            },
        });

    return {
        loadingApprove: approveMutation.isPending,
        loadingReject: rejectMutation.isPending,
        error:
            approveMutation.error
                ? handleBackendError(approveMutation.error)
                : rejectMutation.error
                    ? handleBackendError(rejectMutation.error)
                    : null,
        approveListing: async (payload: ApproveListingPayload = {}) => {
            await approveMutation.mutateAsync(payload);
        },
        rejectListing: async (payload: RejectListingPayload) => {
            await rejectMutation.mutateAsync(payload);
        },
    };
};