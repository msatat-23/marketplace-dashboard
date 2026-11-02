import { useState } from "react";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import {
    updateUserRoleRequest,
    updateUserStatusRequest,
} from "../api/user-details.api";
import type { UserRole, UserStatus } from "../types/users.types";

type UseUserManagementParams = {
    userId: string;
    onSuccess: () => Promise<void>;
};

export const useUserManagement = (
    {
        userId,
        onSuccess,
    }: UseUserManagementParams) => {


    const [loadingStatus, setLoadingStatus] = useState(false);
    const [loadingRole, setLoadingRole] = useState(false);
    const [error, setError] = useState<string | null>(null);


    const updateStatus = async (status: UserStatus) => {
        try {
            setLoadingStatus(true);
            setError(null);

            await updateUserStatusRequest({
                id: userId,
                payload: { status },
            });

            await onSuccess?.();
        } catch (err) {
            setError(handleBackendError(err));
        } finally {
            setLoadingStatus(false);
        }
    };

    const updateRole = async (role: UserRole) => {
        try {
            setLoadingRole(true);
            setError(null);

            await updateUserRoleRequest({
                id: userId,
                payload: { role },
            });

            await onSuccess?.();
        } catch (err) {
            setError(handleBackendError(err));
        } finally {
            setLoadingRole(false);
        }
    };

    return {
        loadingStatus,
        loadingRole,
        error,
        updateStatus,
        updateRole,
        clearError: () => setError(null),
    };
};