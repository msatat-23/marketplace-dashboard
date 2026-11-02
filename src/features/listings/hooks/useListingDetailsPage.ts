import { useQuery } from "@tanstack/react-query";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import { getListingDetailsRequest } from "../api/listing-details.api";

export const useListingDetailsPage = (id: string) => {



    const {
        data,
        isFetching,
        error,
        refetch,
    } = useQuery({
        queryKey: ["admin-listing-details", id],
        queryFn: async () => {
            const res = await getListingDetailsRequest({ id });
            return res.data.data;
        },
        enabled: Boolean(id),
    });



    const refetchListing = async () => {
        await refetch();
    };


    return {
        listing: data ?? null,
        loadingListing: isFetching,
        error: error ? handleBackendError(error) : null,
        refetchListing,
    };
};