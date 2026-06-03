import { useEffect, useState } from "react";
import classes from "./category-attributes-form-modal.module.css";
import FieldWrapper from "../../../components/shared/field-wrapper";
import Backdrop from "../../../components/ui/backdrop";
import Modal from "../../../components/shared/modal";
import ModalHeader from "../../../components/shared/modal-header";
import ModalBody from "../../../components/shared/modal-body";
import ModalGrid from "../../../components/shared/modal-grid";
import ModalSection from "../../../components/shared/modal-section";
import ModalFooter from "../../../components/shared/modal-footer";
import AppInput from "../../../components/shared/app-input";
import AppInputError from "../../../components/shared/app-input-error";
import AppSelect from "../../../components/shared/app-select";
import AppCheckbox from "../../../components/shared/app-checkbox";
import CancelBtn from "../../../components/btns/cancelBtn";
import SubmitBtn from "../../../components/btns/submit-btn";
import type {
    CategoryAttributeListItem,
    CategoryAttributeModalTypes,
    CategoryAttributeFormProperties,
} from "../types/category-attributes.types";
import type { CategoryAttributeFormValues } from "../types/category-attributes.form.types";
import {
    initialCategoryAttributeFormValues,
    mapCategoryAttributeToFormValues,
} from "../utils/category-attributes.form";
import {
    categoryAttributeDataTypeFormOptions,
    categoryAttributeReferenceSourceOptions,
} from "../constants/category-attributes-select-options";
import { categoryAttributeModalContent } from "../constants/category-attribute-modal-content";
import { initialFormErrors } from "../constants/category-attributes-initials";

type CategoryAttributesFormModalProps = {
    isOpen: boolean;
    mode: CategoryAttributeModalTypes;
    initialAttribute?: CategoryAttributeListItem | null;
    attributes: CategoryAttributeListItem[];
    loading?: boolean;
    error: string | null;
    onClose: () => void;
    onSubmit: (values: CategoryAttributeFormValues) => void;
};



const CategoryAttributesFormModal = (
    {
        isOpen,
        mode,
        initialAttribute,
        attributes,
        loading = false,
        error,
        onClose,
        onSubmit,
    }: CategoryAttributesFormModalProps) => {


    const [values, setValues] = useState<CategoryAttributeFormValues>(
        initialAttribute
            ? mapCategoryAttributeToFormValues(initialAttribute)
            : initialCategoryAttributeFormValues
    );

    const [errors, setErrors] =
        useState<Record<CategoryAttributeFormProperties, string>>(initialFormErrors);

    useEffect(() => {
        if (!isOpen) return;

        const resetValuesAndErrors = () => {
            setValues(
                initialAttribute
                    ? mapCategoryAttributeToFormValues(initialAttribute)
                    : initialCategoryAttributeFormValues
            );

            setErrors({ ...initialFormErrors });
        };

        resetValuesAndErrors();
    }, [isOpen, initialAttribute]);

    if (!isOpen) return null;

    
    const isReferenceType = values.dataType === "REFERENCE";
    const isNumberType = values.dataType === "NUMBER";
    const isOptionType =
        values.dataType === "SELECT" || values.dataType === "MULTI_SELECT";

    const availableDependsOnAttributes = attributes.filter(
        (attribute) => attribute.id !== initialAttribute?.id
    );

    const validate = () => {
        const nextErrors: Record<CategoryAttributeFormProperties, string> = {
            ...initialFormErrors,
        };

        if (!values.name.trim()) {
            nextErrors.name = "اسم الخاصية مطلوب";
        }

        if (values.sortOrder < 0) {
            nextErrors.sortOrder = "الترتيب يجب أن يكون 0 أو أكثر";
        }

        if (isReferenceType && !values.referenceSource) {
            nextErrors.referenceSource = "مصدر المرجع مطلوب";
        }

        setErrors(nextErrors);

        return Object.values(nextErrors).every((error) => !error);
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

    const submitText =
        loading ? "جاري الحفظ..." : categoryAttributeModalContent[mode].submitBtn;

    return (
        <Backdrop zindexClass="overlay" onClick={onClose}>

            <Modal>
                
                <ModalHeader
                    title={categoryAttributeModalContent[mode].title}
                    instructions={categoryAttributeModalContent[mode].instructions}
                    onClose={onClose}/>
                

                <ModalBody>
                    <ModalGrid>
                        <FieldWrapper label="اسم الخاصية">
                            <AppInput
                                type="text"
                                value={values.name}
                                placeholder="مثال: اللون"
                                onChange={(value) => handleChange("name", value)}
                            />
                            <AppInputError error={errors.name} />
                        </FieldWrapper>

                        <FieldWrapper label="نوع البيانات">
                            <AppSelect
                                value={values.dataType}
                                options={categoryAttributeDataTypeFormOptions}
                                placeholder="اختر نوع البيانات"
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
                            <AppInputError error={errors.dataType} />
                        </FieldWrapper>

                        {isReferenceType && (
                            <FieldWrapper label="مصدر المرجع">
                                <AppSelect
                                    value={values.referenceSource}
                                    options={categoryAttributeReferenceSourceOptions}
                                    placeholder="اختر مصدر المرجع"
                                    onChange={(value) => handleChange("referenceSource", value)}
                                />
                                <AppInputError error={errors.referenceSource} />
                            </FieldWrapper>
                        )}

                        {isNumberType && (
                            <FieldWrapper label="الوحدة">
                                <AppInput
                                    type="text"
                                    value={values.unit}
                                    placeholder="مثال: كغ / سم / متر"
                                    onChange={(value) => handleChange("unit", value)}
                                />
                                <AppInputError error={errors.unit} />
                            </FieldWrapper>
                        )}

                        <FieldWrapper label="يعتمد على خاصية">
                            <AppSelect
                                value={values.dependsOnAttrId}
                                options={[
                                    { value: "", label: "لا يعتمد على شيء" },
                                    ...availableDependsOnAttributes.map((attribute) => ({
                                        value: attribute.id,
                                        label: attribute.name,
                                    })),
                                ]}
                                placeholder="اختر الخاصية"
                                isClearable
                                onChange={(value) => handleChange("dependsOnAttrId", value)}
                            />
                            <AppInputError error={errors.dependsOnAttrId} />
                        </FieldWrapper>

                        <FieldWrapper label="الترتيب">
                            <AppInput
                                type="number"
                                value={values.sortOrder}
                                onChange={(value) => handleChange("sortOrder", Number(value))}
                                placeholder="الترتيب"
                            />
                            <AppInputError error={errors.sortOrder} />
                        </FieldWrapper>
                    </ModalGrid>

                    <ModalSection>
                        <div className={classes.toggles}>
                            <AppCheckbox
                                label="إجباري"
                                checked={values.isRequired}
                                onChange={(checked) => handleChange("isRequired", checked)}
                            />

                            <AppCheckbox
                                label="قابل للتصفية"
                                checked={values.isFilterable}
                                onChange={(checked) => handleChange("isFilterable", checked)}
                            />

                            <AppCheckbox
                                label="قابل للترتيب"
                                checked={values.isSortable}
                                onChange={(checked) => handleChange("isSortable", checked)}
                            />

                            <AppCheckbox
                                label="ظاهر في البطاقة"
                                checked={values.showInCard}
                                onChange={(checked) => handleChange("showInCard", checked)}
                            />

                            <AppCheckbox
                                label="نشط"
                                checked={values.isActive}
                                onChange={(checked) => handleChange("isActive", checked)}
                            />
                        </div>
                    </ModalSection>

                    {isOptionType && (
                        <ModalSection>
                            <div className={classes.infoBox}>
                                بعد حفظ الخاصية يمكنك إدارة الخيارات من زر "الخيارات".
                            </div>
                        </ModalSection>
                    )}

                    {error && (
                        <ModalSection>
                            <div className={classes.errorBox}>{error}</div>
                        </ModalSection>
                    )}
                </ModalBody>

                <ModalFooter>
                    <CancelBtn onClose={onClose} loading={loading} />

                    <SubmitBtn
                        type="button"
                        onClick={handleSubmit}
                        loading={loading}
                        text={submitText}
                    />
                </ModalFooter>
            </Modal>
        </Backdrop>
    );
};

export default CategoryAttributesFormModal;