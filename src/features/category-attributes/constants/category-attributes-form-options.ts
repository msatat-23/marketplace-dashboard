import type { AppOption } from "../../../app/types/filtersTypes";
import type {
    CategoryAttributeDataType,
    CategoryAttributeReferenceSource,
} from "../types/category-attributes.types";

export const categoryAttributeDataTypeFormOptions: AppOption<CategoryAttributeDataType>[] =
    [
        { label: "نص", value: "TEXT" },
        { label: "نص طويل", value: "LONG_TEXT" },
        { label: "رقم", value: "NUMBER" },
        { label: "صح / خطأ", value: "BOOLEAN" },
        { label: "تاريخ", value: "DATE" },
        { label: "اختيار واحد", value: "SELECT" },
        { label: "اختيارات متعددة", value: "MULTI_SELECT" },
        { label: "مرجع", value: "REFERENCE" },
    ];

export const categoryAttributeReferenceSourceOptions: AppOption<CategoryAttributeReferenceSource>[] =
    [
        { label: "محافظة", value: "GOVERNORATE" },
        { label: "مدينة", value: "CITY" },
        { label: "منطقة", value: "REGION" },
        { label: "تصنيف", value: "CATEGORY" },
        { label: "تصنيف متجر", value: "STORE_CATEGORY" },
    ];