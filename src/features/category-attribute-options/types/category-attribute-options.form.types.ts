export type CategoryAttributeOptionFormValues = {
    value: string;
    sortOrder: number;
    isActive: boolean;
};

export type CreateCategoryAttributeOptionPayload = {
    attributeId: string;
    value: string;
    sortOrder: number;
    isActive: boolean;
};

export type UpdateCategoryAttributeOptionPayload =
    Partial<Omit<CreateCategoryAttributeOptionPayload, "attributeId">>;