import { useEffect, useState } from "react";
import classes from "./category-attribute-option-form-modal.module.css";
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
import AppCheckbox from "../../../components/shared/app-checkbox";
import CancelBtn from "../../../components/btns/cancelBtn";
import SubmitBtn from "../../../components/btns/submit-btn";
import type { CategoryAttributeOptionListItem } from "../types/category-attribute-options.types";
import type { CategoryAttributeOptionFormValues } from "../types/category-attribute-options.form.types";
import {
    initialCategoryAttributeOptionFormValues,
    mapCategoryAttributeOptionToFormValues,
} from "../utils/category-attribute-options.form";

const modalContent = {
    create: {
        title: "إضافة خيار",
        instructions: "أدخل قيمة الخيار الجديد لهذه الخاصية.",
        submitBtn: "إضافة الخيار",
    },
    edit: {
        title: "تعديل الخيار",
        instructions: "حدّث قيمة الخيار الحالية واحفظ التعديلات.",
        submitBtn: "حفظ التعديلات",
    },
};

type CategoryAttributeOptionFormModalProps = {
    isOpen: boolean;
    mode: "create" | "edit";
    initialOption?: CategoryAttributeOptionListItem | null;
    loading?: boolean;
    error: string | null;
    onClose: () => void;
    onSubmit: (values: CategoryAttributeOptionFormValues) => void;
};

const CategoryAttributeOptionFormModal = ({
    isOpen,
    mode,
    initialOption,
    loading = false,
    error,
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

        const initiatValuesAndErrors = () => {
            setValues(
                initialOption
                    ? mapCategoryAttributeOptionToFormValues(initialOption)
                    : initialCategoryAttributeOptionFormValues
            );
            setErrors({});
        };

        initiatValuesAndErrors();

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

    const handleChange = <K extends keyof CategoryAttributeOptionFormValues>(
        key: K,
        value: CategoryAttributeOptionFormValues[K]
    ) => {
        setValues((prev) => ({ ...prev, [key]: value }));
    };

    const handleSubmit = () => {
        if (!validate()) return;
        onSubmit(values);
    };

    const submitText = loading ? "جاري الحفظ..." : modalContent[mode].submitBtn;

    return (
        <Backdrop zindexClass="overlay" onClick={onClose}>
            <Modal>
                <ModalHeader
                    title={modalContent[mode].title}
                    instructions={modalContent[mode].instructions}
                    onClose={onClose}
                />

                <ModalBody>
                    <ModalGrid>
                        <FieldWrapper label="قيمة الخيار">
                            <AppInput
                                type="text"
                                value={values.value}
                                placeholder="مثال: أحمر"
                                onChange={(value) => handleChange("value", value)}
                            />
                            <AppInputError error={errors.value} />
                        </FieldWrapper>

                        <FieldWrapper label="الترتيب">
                            <AppInput
                                type="number"
                                value={values.sortOrder}
                                placeholder="الترتيب"
                                onChange={(value) =>
                                    handleChange("sortOrder", Number(value))
                                }
                            />
                            <AppInputError error={errors.sortOrder} />
                        </FieldWrapper>
                    </ModalGrid>

                    <ModalSection>
                        <AppCheckbox
                            label="نشط"
                            checked={values.isActive}
                            onChange={(checked) => handleChange("isActive", checked)}
                        />
                    </ModalSection>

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

export default CategoryAttributeOptionFormModal;