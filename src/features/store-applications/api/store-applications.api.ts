import { apiClient } from "../../../services/api/apiClient";

import type {
    GetStoreApplicationsListApiResponse,
    GetStoreApplicationsListRequestParams,
    GetStoreApplicationsSummaryApiResponse,
} from "../types/store-applications.api.types";

import { storeApplicationsApiRoutes }
    from "../constants/store-applications-api-routes";

import { buildStoreApplicationsQueryParams }
    from "../utils/store-applications.query-params";



export const getStoreApplicationsListRequest = async ({
    page,
    limit,
    filters,
}: GetStoreApplicationsListRequestParams) => {
    const queryString = buildStoreApplicationsQueryParams({
        page,
        limit,
        filters,
    });

    const response = await apiClient.get<GetStoreApplicationsListApiResponse>(
        `${storeApplicationsApiRoutes.GET_STORE_APPLICATIONS_LIST}?${queryString}`
    );

    return response.data;
};

export const getStoreApplicationsSummaryRequest = async () => {
    const response =
        await apiClient.get<GetStoreApplicationsSummaryApiResponse>(
            storeApplicationsApiRoutes.GET_STORE_APPLICATIONS_SUMMARY
        );

    return response.data;
};