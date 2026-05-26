export const categoryAttributesApiRoutes = {
    GET_CATEGORY_ATTRIBUTES_LIST: (categoryId: string) =>
        `/admin/categories/${categoryId}/attributes`,
    GET_CATEGORY_ATTRIBUTES_SUMMARY: (categoryId: string) =>
        `/admin/categories/${categoryId}/attributes/summary`,
    CREATE_CATEGORY_ATTRIBUTE: "/admin/category-attributes",
    UPDATE_CATEGORY_ATTRIBUTE: (id: string) => `/admin/category-attributes/${id}`,
} as const;