import type {
    UpdateUserRolePayload,
    UpdateUserStatusPayload,
    UserDetails,
} from "./user-details.types";

export type GetUserDetailsResponse = {
    success: boolean;
    data: UserDetails;
};

export type UpdateUserStatusResponse = {
    success: boolean;
    message: string;
    data: UserDetails;
};

export type UpdateUserRoleResponse = {
    success: boolean;
    message: string;
    data: UserDetails;
};

export type GetUserDetailsParams = {
    id: string;
};

export type UpdateUserStatusParams = {
    id: string;
    payload: UpdateUserStatusPayload;
};

export type UpdateUserRoleParams = {
    id: string;
    payload: UpdateUserRolePayload;
};