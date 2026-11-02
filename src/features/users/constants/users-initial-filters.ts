import type { UsersFilters } from "../types/users.types";

export const initialFilters: UsersFilters = {
    search: "",
    status: "ALL",
    role: "ALL",
    cityId: "",
    sortBy: "createdAt",
    sortOrder: "desc",
};