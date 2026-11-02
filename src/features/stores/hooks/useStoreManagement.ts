import { useMutation, useQueryClient } from "@tanstack/react-query";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import {
    updateStoreStatusRequest,
    updateStoreVerificationRequest,
} from "../api/store-details.api";
import type { StoreStatus } from "../types/stores.types";

type UseStoreManagementParams = {
    storeId: string;
    onSuccess?: () => Promise<void> | void;
};

export const useStoreManagement = ({
    storeId,
    onSuccess,
}: UseStoreManagementParams) => {

    const queryClient = useQueryClient();

    const statusMutation = useMutation({
        mutationFn: async (status: StoreStatus) => {
            const res = await updateStoreStatusRequest({
                id: storeId,
                status,
            });
            return res.data;
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["store-details", storeId],
            });

            if (onSuccess) {
                await onSuccess();
            }
        },
    });

    const verificationMutation = useMutation({
        mutationFn: async (isVerified: boolean) => {
            const res = await updateStoreVerificationRequest({
                id: storeId,
                isVerified,
            });
            return res.data;
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["store-details", storeId],
            });

            if (onSuccess) {
                await onSuccess();
            }
        },
    });

    return {
        loadingStatus: statusMutation.isPending,
        loadingVerification: verificationMutation.isPending,
        error:
            statusMutation.error
                ? handleBackendError(statusMutation.error)
                : verificationMutation.error
                    ? handleBackendError(verificationMutation.error)
                    : null,
        updateStatus: async (status: StoreStatus) => {
            await statusMutation.mutateAsync(status);
        },
        updateVerification: async (isVerified: boolean) => {
            await verificationMutation.mutateAsync(isVerified);
        },
    };
};