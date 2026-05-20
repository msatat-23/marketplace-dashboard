import { apiClient } from "../../../services/api/apiClient";
import type {
    GetStoresListApiResponse,
    GetStoresListRequestParams,
    GetStoresSummaryApiResponse,
} from "../types/stores.api.types";
import { storesApiRoutes } from "../constants/stores-api-routes";
import { buildStoresQueryParams } from "../utils/stores.query-params";

export const getStoresListRequest = async ({
    page,
    limit,
    filters,
}: GetStoresListRequestParams) => {
    const queryString = buildStoresQueryParams({
        page,
        limit,
        filters,
    });

    const response = await apiClient.get<GetStoresListApiResponse>(
        `${storesApiRoutes.GET_STORES_LIST}?${queryString}`
    );

    return response.data;
};

export const getStoresSummaryRequest = async () => {
    const response = await apiClient.get<GetStoresSummaryApiResponse>(
        storesApiRoutes.GET_STORES_SUMMARY
    );

    return response.data;
};