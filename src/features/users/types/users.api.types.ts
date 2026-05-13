import type {
    UserListItem,
    UsersFilters,
    UsersSummary,
} from "./users.types";
import type { PaginationMeta } from "../../../app/types/paginationTypes";

export type GetUsersRequestParams = {
    page: number;
    limit: number;
    filters: UsersFilters;
};

export type GetUsersResponse = {
    success: boolean;
    data: {
        items: UserListItem[];
        pagination: PaginationMeta;
    };
};

export type GetUsersSummaryResponse = {
    success: boolean;
    data: UsersSummary;
};