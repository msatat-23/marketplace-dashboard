export const usersApiRoutes = {
    GET_USERS_LIST: "/admin/users",
    GET_USERS_SUMMARY: "/admin/users/summary",
    GET_USER_DETAILS: (id: string) => `/admin/users/${id}`,
    UPDATE_USER_STATUS: (id: string) => `/admin/users/${id}/status`,
    UPDATE_USER_ROLE: (id: string) => `/admin/users/${id}/role`,
} as const;