import { useQuery } from "@tanstack/react-query";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import { getStoreApplicationDetailsRequest } from "../api/store-application-details.api";

export const useStoreApplicationDetailsPage = (id: string) => {
    const {
        data,
        isFetching,
        error,
        refetch,
    } = useQuery({
        queryKey: ["store-application-details", id],
        queryFn: async () => {
            const res = await getStoreApplicationDetailsRequest({ id });
            return res.data.data;
        },
        enabled: Boolean(id),
    });

    const refetchApplication = async () => {
        await refetch();
    };

    return {
        application: data ?? null,
        loadingApplication: isFetching,
        error: error ? handleBackendError(error) : null,
        refetchApplication,
    };
};