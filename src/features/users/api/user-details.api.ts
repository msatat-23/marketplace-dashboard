import { apiClient } from "../../../services/api/apiClient";
import { usersApiRoutes } from "../constants/users-api-routes";
import type {
    GetUserDetailsParams,
    GetUserDetailsResponse,
    UpdateUserRoleParams,
    UpdateUserRoleResponse,
    UpdateUserStatusParams,
    UpdateUserStatusResponse,
} from "../types/user-details.api.types";

export const getUserDetailsRequest = async ({
    id,
}: GetUserDetailsParams) => {
    const response = await apiClient.get<GetUserDetailsResponse>(
        usersApiRoutes.GET_USER_DETAILS(id)
    );

    return response.data;
};

export const updateUserStatusRequest = async ({
    id,
    payload,
}: UpdateUserStatusParams) => {
    const response = await apiClient.patch<UpdateUserStatusResponse>(
        usersApiRoutes.UPDATE_USER_STATUS(id),
        payload
    );

    return response.data;
};

export const updateUserRoleRequest = async ({
    id,
    payload,
}: UpdateUserRoleParams) => {
    const response = await apiClient.patch<UpdateUserRoleResponse>(
        usersApiRoutes.UPDATE_USER_ROLE(id),
        payload
    );

    return response.data;
};