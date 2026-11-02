export type CategoryFormValues = {
    parentId: string;
    name: string;
    description: string;
    showOnHome: boolean;
    homeSortOrder: number;
    sortOrder: number;
    isActive: boolean;
};

export type CategoryFormProperties =
    "parentId" | "name" | "description" | "showOnHome" |
    "homeSortOrder" | "sortOrder" | "isActive";

export type CreateCategoryPayload = {
    parentId?: string | null;
    name: string;
    description: string;
    showOnHome: boolean;
    homeSortOrder: number;
    sortOrder: number;
    isActive: boolean;
};

export type UpdateCategoryPayload = Partial<CreateCategoryPayload>;