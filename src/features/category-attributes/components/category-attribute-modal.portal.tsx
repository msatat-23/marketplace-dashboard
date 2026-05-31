import { createPortal } from "react-dom";
import type { CategoryAttributeListItem } from "../types/category-attributes.types";
import type { CategoryAttributeFormValues } from "../types/category-attributes.form.types";
import CategoryAttributesFormModal from "./category-attributes-form-modal";

type CategoryAttributeModalPortalProps = {
    modal: {
        isOpen: boolean;
        mode: "create" | "edit";
        selectedAttribute: CategoryAttributeListItem | null;
        loading: boolean;
        error: string | null;
    };
    actions: {
        close: () => void;
        submit: (values: CategoryAttributeFormValues) => Promise<void>;
    };
    attributes: CategoryAttributeListItem[];
};

const CategoryAttributeModalPortal = ({
    modal,
    actions,
    attributes,
}: CategoryAttributeModalPortalProps) => {
    if (!modal.isOpen) return null;

    return createPortal(
        <CategoryAttributesFormModal
            isOpen={modal.isOpen}
            mode={modal.mode}
            initialAttribute={modal.selectedAttribute}
            attributes={attributes}
            loading={modal.loading}
            error={modal.error}
            onClose={actions.close}
            onSubmit={(values) => void actions.submit(values)}
        />,
        document.body
    );
};

export default CategoryAttributeModalPortal;