import { useQuery } from "@tanstack/react-query";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import { getStoreDetailsRequest } from "../api/store-details.api";

export const useStoreDetailsPage = (id: string) => {



    const {
        data,
        isFetching,
        error,
        refetch,
    } = useQuery({
        queryKey: ["store-details", id],
        queryFn: async () => {
            const res = await getStoreDetailsRequest({ id });
            return res.data;
        },
        enabled: Boolean(id),
    });

    const refetchStore = async () => {
        await refetch();
    };

    return {
        store: data ?? null,
        loadingStore: isFetching,
        error: error ? handleBackendError(error) : null,
        refetchStore,
    };
};