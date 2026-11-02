export const categoryAttributeOptionsApiRoutes = {
    GET_CATEGORY_ATTRIBUTE_OPTIONS_LIST: (attributeId: string) =>
        `/attributes/${attributeId}/options`,
    GET_CATEGORY_ATTRIBUTE_OPTIONS_SUMMARY: (attributeId: string) =>
        `/attributes/${attributeId}/options/summary`,
    CREATE_CATEGORY_ATTRIBUTE_OPTION: (attributeId: string) =>
        `/attributes/${attributeId}/options`,
    UPDATE_CATEGORY_ATTRIBUTE_OPTION: (id: string) =>
        `/attribute-options/${id}`,
} as const;