import { useEffect, useState } from "react";
import classes from "./categories-form-modal.module.css";
import FieldWrapper from "../../../components/shared/field-wrapper";
import type {
    CategoryListItem,
    CategoryModalTypes,
} from "../types/categories.types";
import type { CategoryFormProperties, CategoryFormValues } from "../types/categories.form.types";
import {
    initialCategoryFormValues,
    mapCategoryToFormValues,
} from "../utils/categories.form";
import Backdrop from "../../../components/ui/backdrop";
import ModalHeader from "../../../components/shared/modal-header";
import { categoryModalContent } from "../constants/category-model-content";
import ModalFooter from "../../../components/shared/modal-footer";
import ModalBody from "../../../components/shared/modal-body";
import ModalGrid from "../../../components/shared/modal-grid";
import ModalSection from "../../../components/shared/modal-section";
import Modal from "../../../components/shared/modal";
import AppInput from "../../../components/shared/app-input";
import AppInputError from "../../../components/shared/app-input-error";
import CategoryIconUpload from "./category-icon-upload";
import { initialFormErrors } from "../constants/categories-initials";
import CategoryAsyncSelect from "./category-async-select";
import AppCheckbox from "../../../components/shared/app-checkbox";
import CancelBtn from "../../../components/btns/cancelBtn";
import SubmitBtn from "../../../components/btns/submit-btn";
import AppTextArea from "../../../components/shared/app-textarea";

type CategoryFormModalProps = {
    isOpen: boolean;
    mode: CategoryModalTypes;
    initialCategory?: CategoryListItem | null;
    loading?: boolean;
    onClose: () => void;
    onSubmit: (values: CategoryFormValues) => void;
    error: string | null;
    onRefreshAfterUpload?: () => Promise<void> | void;
};

const CategoryFormModal = ({
    isOpen,
    mode,
    initialCategory,
    loading = false,
    onClose,
    onSubmit,
    error,
    onRefreshAfterUpload,
}: CategoryFormModalProps) => {



    const [values, setValues] =
        useState<CategoryFormValues>
            (
                initialCategory ?
                    mapCategoryToFormValues(initialCategory) :
                    initialCategoryFormValues
            );


    const [errors, setErrors] =
        useState<Record<CategoryFormProperties, string>>(initialFormErrors);




    useEffect(() => {

        if (!isOpen) return;

        const resetValuesAndErrors = () => {

            setValues(
                initialCategory ?
                    mapCategoryToFormValues(initialCategory) :
                    initialCategoryFormValues);

            setErrors({ ...initialFormErrors });

        };

        resetValuesAndErrors();

    }, [isOpen, initialCategory]);


    if (!isOpen) return null;


    const validate = () => {
        const nextErrors: Record<CategoryFormProperties, string> =
            { ...initialFormErrors };

        if (!values.name.trim()) {
            nextErrors.name = "اسم التصنيف مطلوب";
        }

        if (!values.description.trim()) {
            nextErrors.description = "وصف التصنيف مطلوب";
        }

        if (values.sortOrder < 0) {
            nextErrors.sortOrder = "الترتيب يجب أن يكون 0 أو أكثر";
        }

        if (values.homeSortOrder < 0) {
            nextErrors.homeSortOrder = "ترتيب الرئيسية يجب أن يكون 0 أو أكثر";
        }

        setErrors(nextErrors);
        return Object.values(nextErrors).every((error) => !error);
    };


    const handleChange = <K extends keyof CategoryFormValues>
        (
            key: K,
            value: CategoryFormValues[K]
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
        loading ? "جاري الحفظ..." : categoryModalContent[mode].submitBtn;


    return (
        <Backdrop zindexClass="overlay" onClick={onClose}>

            <Modal>

                <ModalHeader
                    title={categoryModalContent[mode].title}
                    instructions={categoryModalContent[mode].instructions}
                    onClose={onClose} />

                <ModalBody>

                    <ModalGrid>

                        <FieldWrapper label="التصنيف الأب">
                            <CategoryAsyncSelect
                                value={values.parentId}
                                placeholder="اختر التصنيف الأب"
                                isClearable
                                excludeId={initialCategory?.id}
                                onlyActive={true}
                                onChange={(value) => {
                                    handleChange("parentId", value === "ROOT" ? "" : value);
                                }} />
                        </FieldWrapper>

                        <FieldWrapper label="اسم التصنيف">
                            <AppInput
                                type="text"
                                value={values.name}
                                placeholder="مثال: إلكترونيات"
                                onChange={(value) => handleChange("name", value)} />
                            <AppInputError error={errors.name} />
                        </FieldWrapper>

                        <FieldWrapper label="الترتيب">
                            <AppInput
                                type="number"
                                value={String(values.sortOrder)}
                                onChange={(value) => handleChange("sortOrder", Number(value))}
                                placeholder="الترتيب" />
                            <AppInputError error={errors.sortOrder} />
                        </FieldWrapper>

                        <FieldWrapper label="ترتيب الرئيسية">
                            <AppInput
                                type="number"
                                value={String(values.homeSortOrder)}
                                onChange={(value) => handleChange("homeSortOrder", Number(value))}
                                placeholder="ترتيب الرئيسية" />
                            <AppInputError error={errors.homeSortOrder} />
                        </FieldWrapper>

                        <FieldWrapper label="الوصف">
                            <AppTextArea
                                value={values.description}
                                onChange={(val) => handleChange("description", val)}
                                placeholder="وصف مختصر للتصنيف" />
                            <AppInputError error={errors.description} />
                        </FieldWrapper>
                        {
                            mode === "edit" && initialCategory &&
                            <CategoryIconUpload
                                categoryId={initialCategory.id}
                                currentIconUrl={initialCategory.iconUrl}
                                onUploadSuccess={onRefreshAfterUpload} />
                        }
                    </ModalGrid>

                    <ModalSection>

                        <div className={classes.toggles}>

                            <AppCheckbox
                                label="إظهار في الرئيسية"
                                checked={values.showOnHome}
                                onChange={(checked) => handleChange("showOnHome", checked)} />

                            <AppCheckbox
                                label="نشط"
                                checked={values.isActive}
                                onChange={(checked) => handleChange("isActive", checked)} />

                        </div>

                    </ModalSection>

                    {
                        error &&
                        <ModalSection>
                            <div className={classes.errorBox}>{error}</div>
                        </ModalSection>
                    }

                </ModalBody>

                <ModalFooter>

                    <CancelBtn onClose={onClose} loading={loading} />

                    <SubmitBtn
                        type="button"
                        onClick={handleSubmit}
                        loading={loading}
                        text={submitText} />

                </ModalFooter>

            </Modal>

        </Backdrop>
    );
};

export default CategoryFormModal;