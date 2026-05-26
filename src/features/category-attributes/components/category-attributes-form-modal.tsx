import { useEffect, useMemo, useState } from "react";
import classes from "./category-attributes-form-modal.module.css"
import FieldWrapper from "../../../components/shared/field-wrapper";
import AppSelect from "../../../components/shared/app-select";
import type {
    CategoryAttributeListItem,
    CategoryAttributeReferenceSource,
} from "../types/category-attributes.types";
import type { CategoryAttributeFormValues } from "../types/category-attributes.form.types";
import {
    initialCategoryAttributeFormValues,
    mapCategoryAttributeToFormValues,
} from "../utils/category-attributes.form";
import {
    categoryAttributeDataTypeFormOptions,
    categoryAttributeReferenceSourceOptions,
} from "../constants/category-attributes-form-options";

type CategoryAttributeFormModalProps = {
    isOpen: boolean;
    mode: "create" | "edit";
    initialAttribute?: CategoryAttributeListItem | null;
    attributes: CategoryAttributeListItem[];
    loading?: boolean;
    onClose: () => void;
    onSubmit: (values: CategoryAttributeFormValues) => void;
};

const CategoryAttributeFormModal = ({
    isOpen,
    mode,
    initialAttribute,
    attributes,
    loading = false,
    onClose,
    onSubmit,
}: CategoryAttributeFormModalProps) => {
    const [values, setValues] = useState<CategoryAttributeFormValues>(
        initialAttribute
            ? mapCategoryAttributeToFormValues(initialAttribute)
            : initialCategoryAttributeFormValues
    );

    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (!isOpen) return;

        const updateValues = () => {
            setValues(
                initialAttribute
                    ? mapCategoryAttributeToFormValues(initialAttribute)
                    : initialCategoryAttributeFormValues
            );
            setErrors({});
        };

        updateValues();

    }, [isOpen, initialAttribute]);

    const availableDependsOnAttributes = useMemo(() => {
        return attributes.filter((attribute) => attribute.id !== initialAttribute?.id);
    }, [attributes, initialAttribute?.id]);

    if (!isOpen) return null;

    const isReferenceType = values.dataType === "REFERENCE";
    const isOptionType =
        values.dataType === "SELECT" || values.dataType === "MULTI_SELECT";
    const isNumericType = values.dataType === "NUMBER";
    const isLongTextType = values.dataType === "LONG_TEXT";

    const validate = () => {
        const nextErrors: Record<string, string> = {};

        if (!values.name.trim()) {
            nextErrors.name = "اسم الخاصية مطلوب";
        }

        if (values.sortOrder < 0) {
            nextErrors.sortOrder = "الترتيب يجب أن يكون 0 أو أكثر";
        }

        if (isReferenceType && !values.referenceSource) {
            nextErrors.referenceSource = "مصدر المرجع مطلوب لهذا النوع";
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    const handleChange = <K extends keyof CategoryAttributeFormValues>(
        key: K,
        value: CategoryAttributeFormValues[K]
    ) => {
        setValues((prev) => ({
            ...prev,
            [key]: value,
        }));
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
                            {mode === "create" ? "إضافة خاصية" : "تعديل الخاصية"}
                        </h2>
                        <p className={classes.subtitle}>
                            {mode === "create"
                                ? "أدخل إعدادات الخاصية الجديدة"
                                : "حدّث إعدادات الخاصية الحالية"}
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
                    <div className={classes.grid}>
                        <FieldWrapper label="اسم الخاصية">
                            <input
                                type="text"
                                className={classes.input}
                                value={values.name}
                                onChange={(e) => handleChange("name", e.target.value)}
                                placeholder="مثال: اللون"
                            />
                            {errors.name ? (
                                <span className={classes.errorText}>{errors.name}</span>
                            ) : null}
                        </FieldWrapper>

                        <FieldWrapper label="نوع البيانات">
                            <AppSelect
                                options={categoryAttributeDataTypeFormOptions}
                                value={values.dataType}
                                onChange={(value) => {
                                    handleChange("dataType", value);
                                    if (value !== "REFERENCE") {
                                        handleChange("referenceSource", "");
                                    }
                                    if (value !== "NUMBER") {
                                        handleChange("unit", "");
                                    }
                                }}
                            />
                        </FieldWrapper>

                        {isReferenceType ? (
                            <FieldWrapper label="مصدر المرجع">
                                <AppSelect<CategoryAttributeReferenceSource>
                                    options={categoryAttributeReferenceSourceOptions}
                                    value={
                                        values.referenceSource
                                            ? values.referenceSource
                                            : categoryAttributeReferenceSourceOptions[0].value
                                    }
                                    onChange={(value) => handleChange("referenceSource", value)}
                                />
                                {errors.referenceSource ? (
                                    <span className={classes.errorText}>
                                        {errors.referenceSource}
                                    </span>
                                ) : null}
                            </FieldWrapper>
                        ) : null}

                        {isNumericType ? (
                            <FieldWrapper label="الوحدة">
                                <input
                                    type="text"
                                    className={classes.input}
                                    value={values.unit}
                                    onChange={(e) => handleChange("unit", e.target.value)}
                                    placeholder="مثال: كم، كغ، سم"
                                />
                            </FieldWrapper>
                        ) : null}

                        <FieldWrapper label="يعتمد على خاصية">
                            <select
                                className={classes.input}
                                value={values.dependsOnAttrId}
                                onChange={(e) =>
                                    handleChange("dependsOnAttrId", e.target.value)
                                }
                            >
                                <option value="">لا يعتمد على شيء</option>

                                {availableDependsOnAttributes.map((attribute) => (
                                    <option key={attribute.id} value={attribute.id}>
                                        {attribute.name}
                                    </option>
                                ))}
                            </select>
                        </FieldWrapper>

                        <FieldWrapper label="الترتيب">
                            <input
                                type="number"
                                className={classes.input}
                                value={values.sortOrder}
                                onChange={(e) =>
                                    handleChange("sortOrder", Number(e.target.value))
                                }
                            />
                            {errors.sortOrder ? (
                                <span className={classes.errorText}>{errors.sortOrder}</span>
                            ) : null}
                        </FieldWrapper>

                        {isLongTextType ? (
                            <div className={classes.infoBox}>
                                هذا النوع مناسب للنصوص الطويلة مثل الوصف والملاحظات.
                            </div>
                        ) : null}

                        {isOptionType ? (
                            <div className={classes.infoBox}>
                                بعد إنشاء الخاصية يمكنك إدارة الخيارات من زر "الخيارات".
                            </div>
                        ) : null}
                    </div>

                    <div className={classes.toggles}>
                        <label className={classes.toggleItem}>
                            <input
                                type="checkbox"
                                checked={values.isRequired}
                                onChange={(e) => handleChange("isRequired", e.target.checked)}
                            />
                            <span>إجباري</span>
                        </label>

                        <label className={classes.toggleItem}>
                            <input
                                type="checkbox"
                                checked={values.isFilterable}
                                onChange={(e) => handleChange("isFilterable", e.target.checked)}
                            />
                            <span>قابل للتصفية</span>
                        </label>

                        <label className={classes.toggleItem}>
                            <input
                                type="checkbox"
                                checked={values.isSortable}
                                onChange={(e) => handleChange("isSortable", e.target.checked)}
                            />
                            <span>قابل للترتيب</span>
                        </label>

                        <label className={classes.toggleItem}>
                            <input
                                type="checkbox"
                                checked={values.showInCard}
                                onChange={(e) => handleChange("showInCard", e.target.checked)}
                            />
                            <span>ظاهر في البطاقة</span>
                        </label>

                        <label className={classes.toggleItem}>
                            <input
                                type="checkbox"
                                checked={values.isActive}
                                onChange={(e) => handleChange("isActive", e.target.checked)}
                            />
                            <span>نشط</span>
                        </label>
                    </div>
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
                                ? "إضافة الخاصية"
                                : "حفظ التعديلات"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CategoryAttributeFormModal;