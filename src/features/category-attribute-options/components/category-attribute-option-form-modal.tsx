import { useEffect, useState } from "react";
import classes from "./category-attribute-option-form-modal.module.css";
import FieldWrapper from "../../../components/shared/field-wrapper";
import type { CategoryAttributeOptionListItem } from "../types/category-attribute-options.types";
import type { CategoryAttributeOptionFormValues } from "../types/category-attribute-options.form.types";
import {
    initialCategoryAttributeOptionFormValues,
    mapCategoryAttributeOptionToFormValues,
} from "../utils/category-attribute-options.form";

type CategoryAttributeOptionFormModalProps = {
    isOpen: boolean;
    mode: "create" | "edit";
    initialOption?: CategoryAttributeOptionListItem | null;
    loading?: boolean;
    onClose: () => void;
    onSubmit: (values: CategoryAttributeOptionFormValues) => void;
};

const CategoryAttributeOptionFormModal = ({
    isOpen,
    mode,
    initialOption,
    loading = false,
    onClose,
    onSubmit,
}: CategoryAttributeOptionFormModalProps) => {
    const [values, setValues] = useState<CategoryAttributeOptionFormValues>(
        initialOption
            ? mapCategoryAttributeOptionToFormValues(initialOption)
            : initialCategoryAttributeOptionFormValues
    );

    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (!isOpen) return;

        const updateValues = () => {
            setValues(
                initialOption
                    ? mapCategoryAttributeOptionToFormValues(initialOption)
                    : initialCategoryAttributeOptionFormValues
            );
            setErrors({});
        };

        updateValues();

    }, [isOpen, initialOption]);

    if (!isOpen) return null;

    const validate = () => {
        const nextErrors: Record<string, string> = {};

        if (!values.value.trim()) {
            nextErrors.value = "قيمة الخيار مطلوبة";
        }

        if (values.sortOrder < 0) {
            nextErrors.sortOrder = "الترتيب يجب أن يكون 0 أو أكثر";
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = () => {
        if (!validate()) return;
        onSubmit(values);
    };

    return (
        <div className={classes.overlay}>
            <div className={classes.modal}>
                <div className={classes.header}>
                    <div>
                        <h2 className={classes.title}>
                            {mode === "create" ? "إضافة خيار" : "تعديل الخيار"}
                        </h2>
                        <p className={classes.subtitle}>
                            {mode === "create"
                                ? "أدخل قيمة الخيار الجديد"
                                : "حدّث قيمة الخيار الحالية"}
                        </p>
                    </div>

                    <button
                        type="button"
                        className={classes.closeButton}
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>

                <div className={classes.body}>
                    <FieldWrapper label="قيمة الخيار">
                        <input
                            type="text"
                            className={classes.input}
                            value={values.value}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, value: e.target.value }))
                            }
                            placeholder="مثال: أحمر"
                        />
                        {errors.value ? (
                            <span className={classes.errorText}>{errors.value}</span>
                        ) : null}
                    </FieldWrapper>

                    <FieldWrapper label="الترتيب">
                        <input
                            type="number"
                            className={classes.input}
                            value={values.sortOrder}
                            onChange={(e) =>
                                setValues((prev) => ({
                                    ...prev,
                                    sortOrder: Number(e.target.value),
                                }))
                            }
                        />
                        {errors.sortOrder ? (
                            <span className={classes.errorText}>{errors.sortOrder}</span>
                        ) : null}
                    </FieldWrapper>

                    <label className={classes.toggleItem}>
                        <input
                            type="checkbox"
                            checked={values.isActive}
                            onChange={(e) =>
                                setValues((prev) => ({
                                    ...prev,
                                    isActive: e.target.checked,
                                }))
                            }
                        />
                        <span>نشط</span>
                    </label>
                </div>

                <div className={classes.footer}>
                    <button
                        type="button"
                        className={classes.cancelButton}
                        onClick={onClose}
                        disabled={loading}
                    >
                        إلغاء
                    </button>

                    <button
                        type="button"
                        className={classes.submitButton}
                        onClick={handleSubmit}
                        disabled={loading}
                    >
                        {loading
                            ? "جاري الحفظ..."
                            : mode === "create"
                                ? "إضافة الخيار"
                                : "حفظ التعديلات"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CategoryAttributeOptionFormModal;