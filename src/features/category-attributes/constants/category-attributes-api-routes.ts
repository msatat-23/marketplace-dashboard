export const categoryAttributesApiRoutes = {
    GET_CATEGORY_ATTRIBUTES_LIST: (categoryId: string) =>
        `/admin/categories/${categoryId}/attributes`,
    GET_CATEGORY_ATTRIBUTES_SUMMARY: (categoryId: string) =>
        `/admin/categories/${categoryId}/attributes/summary`,
    GET_CATEGORY_ATTRIBUTE_BY_ID: (id: string) =>
        `/admin/category-attributes/${id}`,
    CREATE_CATEGORY_ATTRIBUTE: "/admin/category-attributes",
    UPDATE_CATEGORY_ATTRIBUTE: (id: string) =>
        `/admin/category-attributes/${id}`,
    TOGGLE_CATEGORY_ATTRIBUTE_ACTIVE: (id: string) =>
        `/admin/category-attributes/${id}/active`,
} as const;