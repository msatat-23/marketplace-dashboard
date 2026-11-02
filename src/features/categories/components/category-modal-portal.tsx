import { createPortal } from "react-dom";

import CategoryFormModal from "./categories-form-modal";

import type { CategoryListItem } from "../types/categories.types";
import type { UseCategoryModalReturn } from "../hooks/useCategoryModal";


type CategoryModalPortalProps = {
    modal: UseCategoryModalReturn["modal"];
    actions: UseCategoryModalReturn["actions"];
    categories: CategoryListItem[];
};

const CategoryModalPortal = ({
    modal,
    actions,
}: CategoryModalPortalProps) => {


    const parentElement = document.getElementById("modal-portal");


    if (!parentElement) {
        return null;
    }


    return createPortal(
        <CategoryFormModal
            isOpen={modal.isOpen}
            mode={modal.mode}
            initialCategory={modal.selectedCategory}
            loading={modal.loading}
            onClose={actions.close}
            onSubmit={actions.submit}
            error={modal.error}
            onRefreshAfterUpload={actions.refetchPage} />,
        parentElement);

};

export default CategoryModalPortal;