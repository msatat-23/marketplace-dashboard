import type { PaginationMeta } from "../../../app/types/paginationTypes";
import type {
    CategoryAttributeFormProperties,
    CategoryAttributesSummary,
} from "../types/category-attributes.types";

const DEFAULT_LIMIT = 10;

export const initialPagination: PaginationMeta = {
    page: 1,
    limit: DEFAULT_LIMIT,
    total: 0,
    totalPages: 1,
};

export const emptySummary: CategoryAttributesSummary = {
    totalAttributes: 0,
    activeAttributes: 0,
    requiredAttributes: 0,
    filterableAttributes: 0,
};

export const initialFormErrors: Record<CategoryAttributeFormProperties, string> =
{
    name: "",
    dataType: "",
    referenceSource: "",
    dependsOnAttrId: "",
    unit: "",
    sortOrder: "",
};