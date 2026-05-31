import type { CategoryAttributeModalTypes } from "../types/category-attributes.types";

export const categoryAttributeModalContent: Record<
    CategoryAttributeModalTypes,
    {
        title: string;
        instructions: string;
        submitBtn: string;
    }
> = {
    create: {
        title: "إضافة خاصية",
        instructions: "أدخل بيانات الخاصية الجديدة لهذا التصنيف.",
        submitBtn: "إضافة الخاصية",
    },
    edit: {
        title: "تعديل الخاصية",
        instructions: "حدّث بيانات الخاصية الحالية واحفظ التعديلات.",
        submitBtn: "حفظ التعديلات",
    },
};