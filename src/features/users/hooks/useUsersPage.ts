import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import type { PaginationMeta } from "../../../app/types/paginationTypes";
import { useUsersFilters } from "./useUsersFilter";
import { initialFilters } from "../constants/users-initial-filters";
import {
    getUsersListRequest,
    getUsersSummaryRequest
} from "../api/users.api";
import type { UsersSummary } from "../types/users.types";

const DEFAULT_LIMIT = 10;

const initialPagination: PaginationMeta = {
    page: 1,
    limit: DEFAULT_LIMIT,
    total: 0,
    totalPages: 1,
};

export const useUsersPage = () => {

    const [page, setPage] = useState(1);

    const queryClient = useQueryClient();

    const {
        filters,
        updateSearch,
        updateStatus,
        updateRole,
        updateCity,
        updateSortBy,
        updateSortOrder,
        clearFilters: clearUsersFilters,
    } = useUsersFilters({ initialFilters, setPage });


    const {
        data: usersData,
        isLoading: loadingUsers,
        error: usersError,
    } = useQuery({

        queryKey: ["users", page, filters],
        queryFn: async () => {
            const res = await getUsersListRequest({
                page,
                limit: DEFAULT_LIMIT,
                filters,
            });
            return res.data;
        },

    });


    const {
        data: summary,
        isLoading: loadingSummary,
        error: summaryError,
    } = useQuery({

        queryKey: ["users-summary"],
        queryFn: async () => {
            const res = await getUsersSummaryRequest();
            return res.data;
        },

    });

    const refetch = async () => {
        await queryClient.invalidateQueries({ queryKey: ["users"] });
        await queryClient.invalidateQueries({ queryKey: ["users-summary"] });
    };

    const clearFilters = () => {
        clearUsersFilters();
        setPage(1);
    };

    return {
        data: {
            users: usersData?.items ?? [],
            pagination: usersData?.pagination ?? initialPagination,
            summary: summary ?? ({} as UsersSummary),
        },

        filters,

        loadingUsers,
        loadingSummary,

        error: usersError || summaryError
            ? handleBackendError(usersError || summaryError)
            : null,

        page,
        setPage,

        updateSearch,
        updateStatus,
        updateRole,
        updateCity,
        updateSortBy,
        updateSortOrder,

        clearFilters,
        refetch,
    };
};













































































































// import { useCallback, useEffect, useState } from "react";
// import { handleBackendError } from "../../../app/utils/handleBackendError";
// import type { PaginationMeta } from "../../../app/types/paginationTypes";
// import { useUsersFilters } from "./useUsersFilter";
// import { initialFilters } from "../constants/users-initial-filters";
// import {
//     getUsersListRequest,
//     getUsersSummaryRequest
// } from "../api/users.api";
// import type { UserListItem, UsersSummary } from "../types/users.types";

// const DEFAULT_LIMIT = 10;

// const initialSummary: UsersSummary = {
//     totalUsers: 0,
//     activeUsers: 0,
//     pendingUsers: 0,
//     suspendedUsers: 0,
// };

// const initialPagination: PaginationMeta = {
//     page: 1,
//     limit: DEFAULT_LIMIT,
//     total: 0,
//     totalPages: 1,
// };

// export const useUsersPage = () => {

//     const [page, setPage] = useState<number>(1);

//     const {
//         filters,
//         updateSearch,
//         updateStatus,
//         updateRole,
//         updateCity,
//         updateSortBy,
//         updateSortOrder,
//         clearFilters: clearUsersFilters,
//     } = useUsersFilters({ initialFilters, setPage });

//     const [users, setUsers] = useState<UserListItem[]>([]);

//     const [summary, setSummary] = useState<UsersSummary>(initialSummary);

//     const [pagination, setPagination] =
//         useState<PaginationMeta>(initialPagination);

//     const [loadingSummary, setLoadingSummary] = useState<boolean>(true);
//     const [loadingUsers, setLoadingUsers] = useState<boolean>(true);

//     const [error, setError] = useState<string | null>(null);



//     const fetchSummary =
//         useCallback(async () => {

//             const result = await getUsersSummaryRequest();

//             return result.data;
//         }, []);

//     const fetchUsers =
//         useCallback(async () => {

//             const result = await getUsersListRequest({
//                 page,
//                 limit: pagination.limit,
//                 filters,
//             });

//             return result.data
//         }, [page, pagination.limit, filters]);


//     useEffect(() => {

//         const runSummary = async () => {
//             try {

//                 setLoadingSummary(true);
//                 setError(null);


//                 const summaryResult = await fetchSummary();

//                 setSummary(summaryResult);

//             } catch (err) {

//                 const message = handleBackendError(err);
//                 setError(message);

//             } finally {

//                 setLoadingSummary(false);

//             };
//         };

//         runSummary();

//     }, [fetchSummary]);


//     useEffect(() => {

//         const runUsers = async () => {
//             try {

//                 setLoadingUsers(true);
//                 setError(null);


//                 const usersResult = await fetchUsers();


//                 setUsers(usersResult.items);
//                 setPagination(usersResult.pagination);

//             } catch (err) {

//                 const message = handleBackendError(err);
//                 setError(message);

//             } finally {

//                 setLoadingUsers(false);

//             };
//         };

//         runUsers();

//     }, [page, filters, fetchUsers]);

//     const refetch = async () => {

//         try {

//             setLoadingSummary(true);
//             setLoadingUsers(true);
//             setError(null);

//             const [summaryResult, usersResult] = await Promise.all([
//                 fetchSummary(),
//                 fetchUsers(),
//             ]);

//             setSummary(summaryResult);
//             setUsers(usersResult.items);
//             setPagination(usersResult.pagination);

//         } catch (err) {

//             const message = handleBackendError(err);
//             setError(message);

//         } finally {

//             setLoadingSummary(false);
//             setLoadingUsers(false);

//         };

//     };

//     const clearFilters = () => {
//         clearUsersFilters();
//         setPage(1);
//     };

//     const data = { summary, users, pagination };

//     return {
//         data,
//         filters,
//         loadingSummary,
//         loadingUsers,
//         error,
//         page,
//         setPage,
//         updateSearch,
//         updateStatus,
//         updateRole,
//         updateCity,
//         updateSortBy,
//         updateSortOrder,
//         clearFilters,
//         refetch,
//     };

// };