import type { CategoryFormProperties } from "../types/categories.form.types";



export const initialFormErrors = {
    "parentId": "",
    "name": "",
    "description": "",
    "showOnHome": "",
    "homeSortOrder": "",
    "sortOrder": "",
    "isActive": ""
} satisfies Record<CategoryFormProperties, string>;