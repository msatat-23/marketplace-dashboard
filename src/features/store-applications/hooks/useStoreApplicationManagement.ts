import { useMutation, useQueryClient } from "@tanstack/react-query";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import {
    approveStoreApplicationRequest,
    rejectStoreApplicationRequest,
    requestStoreApplicationChangesRequest,
} from "../api/store-application-details.api";

type UseStoreApplicationManagementParams = {
    applicationId: string;
    onSuccess?: () => Promise<void> | void;
};

type RejectStoreApplicationParams = {
    rejectionReason: string;
    adminNotes?: string;
};

type RequestChangesParams = {
    adminNotes: string;
};

export const useStoreApplicationManagement = ({
    applicationId,
    onSuccess,
}: UseStoreApplicationManagementParams) => {
    const queryClient = useQueryClient();

    const approveMutation = useMutation({
        mutationFn: async () => {
            const res = await approveStoreApplicationRequest({
                id: applicationId,
            });
            return res.data;
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["store-application-details", applicationId],
            });

            if (onSuccess) {
                await onSuccess();
            }
        },
    });

    const rejectMutation = useMutation({
        mutationFn: async (payload: RejectStoreApplicationParams) => {
            const res = await rejectStoreApplicationRequest({
                id: applicationId,
                rejectionReason: payload.rejectionReason,
                adminNotes: payload.adminNotes,
            });
            return res.data;
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["store-application-details", applicationId],
            });

            if (onSuccess) {
                await onSuccess();
            }
        },
    });

    const requestChangesMutation = useMutation({
        mutationFn: async (payload: RequestChangesParams) => {
            const res = await requestStoreApplicationChangesRequest({
                id: applicationId,
                adminNotes: payload.adminNotes,
            });
            return res.data;
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["store-application-details", applicationId],
            });

            if (onSuccess) {
                await onSuccess();
            }
        },
    });

    return {
        loadingApprove: approveMutation.isPending,
        loadingReject: rejectMutation.isPending,
        loadingRequestChanges: requestChangesMutation.isPending,
        error:
            approveMutation.error
                ? handleBackendError(approveMutation.error)
                : rejectMutation.error
                    ? handleBackendError(rejectMutation.error)
                    : requestChangesMutation.error
                        ? handleBackendError(requestChangesMutation.error)
                        : null,
        approveApplication: async () => {
            await approveMutation.mutateAsync();
        },
        rejectApplication: async (payload: RejectStoreApplicationParams) => {
            await rejectMutation.mutateAsync(payload);
        },
        requestChangesApplication: async (payload: RequestChangesParams) => {
            await requestChangesMutation.mutateAsync(payload);
        },
    };
};