import { useQuery } from "@tanstack/react-query";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import { getUserDetailsRequest } from "../api/user-details.api";

export const useUserDetailsPage = (id: string) => {


    const {
        data,
        isFetching,
        error,
        refetch,
    } = useQuery({
        queryKey: ["user-details", id],
        queryFn: async () => {
            const res = await getUserDetailsRequest({ id });
            return res.data;
        },
        enabled: Boolean(id),
    });

    const refetchUser = async () => {
        await refetch();
    };

    return {
        user: data ?? null,
        loadingUser: isFetching,
        error: error ? handleBackendError(error) : null,
        refetchUser: refetchUser,
    };
};