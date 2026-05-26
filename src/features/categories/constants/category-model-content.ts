

type CategoryModalTypes = "create" | "edit";


type CategoryModalContent = {
    title: string;
    instructions: string;
    loading: string;
    submitBtn: string;
};


export const categoryModalContent = {
    "create": {
        title: "إضافة تصنيف",
        instructions: "أدخل بيانات التصنيف الجديد",
        loading: "جاري الحفظ",
        submitBtn: "إضافة التصنيف"
    },
    "edit": {
        title: "تعديل التصنيف",
        instructions: "حدّث بيانات التصنيف الحالي",
        loading: "جاري الحفظ",
        submitBtn: "حفظ التعديلات"
    }
} satisfies Record<CategoryModalTypes, CategoryModalContent>;