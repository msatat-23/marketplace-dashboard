export const categoriesApiRoutes = {
    GET_CATEGORIES_LIST: "/admin/categories",
    GET_CATEGORIES_SUMMARY: "/admin/categories/summary",
    CREATE_CATEGORY: "/admin/categories",
    UPDATE_CATEGORY: (id: string) => `/admin/categories/${id}`,
} as const;