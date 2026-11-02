
import type {
    GetUsersResponse,
    GetUsersSummaryResponse,
    GetUsersRequestParams,
} from "../types/users.api.types";
import { usersApiRoutes } from "../constants/users-api-routes";
import { buildUsersQueryParams } from "../utils/users.query-params";
import { apiClient } from "../../../services/api/apiClient";

export const getUsersListRequest = async ({
    page,
    limit,
    filters,
}: GetUsersRequestParams) => {
    
    const queryString = buildUsersQueryParams({
        page,
        limit,
        filters,
    });

    const response = await apiClient.get<GetUsersResponse>(
        `${usersApiRoutes.GET_USERS_LIST}?${queryString}`
    );

    return response.data;
};

export const getUsersSummaryRequest = async () => {
    const response = await apiClient.get<GetUsersSummaryResponse>(
        usersApiRoutes.GET_USERS_SUMMARY
    );

    return response.data;
};