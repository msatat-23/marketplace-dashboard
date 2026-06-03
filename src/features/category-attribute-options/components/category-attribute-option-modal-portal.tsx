import { createPortal } from "react-dom";
import type { CategoryAttributeOptionListItem } from "../types/category-attribute-options.types";
import type { CategoryAttributeOptionFormValues } from "../types/category-attribute-options.form.types";
import CategoryAttributeOptionFormModal from "./category-attribute-option-form-modal";

type CategoryAttributeOptionModalPortalProps = {
    modal: {
        isOpen: boolean;
        mode: "create" | "edit";
        selectedOption: CategoryAttributeOptionListItem | null;
        loading: boolean;
        error: string | null;
    };
    actions: {
        close: () => void;
        submit: (values: CategoryAttributeOptionFormValues) => Promise<void>;
    };
};

const CategoryAttributeOptionModalPortal = ({
    modal,
    actions,
}: CategoryAttributeOptionModalPortalProps) => {
    if (!modal.isOpen) return null;

    return createPortal(
        <CategoryAttributeOptionFormModal
            isOpen={modal.isOpen}
            mode={modal.mode}
            initialOption={modal.selectedOption}
            loading={modal.loading}
            error={modal.error}
            onClose={actions.close}
            onSubmit={(values) => void actions.submit(values)}
        />,
        document.body
    );
};

export default CategoryAttributeOptionModalPortal;