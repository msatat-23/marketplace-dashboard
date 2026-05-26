import { useState } from "react";
import { useParams } from "react-router";
import classes from "./category-attributes-page-view.module.css";
import Pagination from "../../../components/pagination/pagination";
import CategoryAttributesPageHeader from "./category-attributes-page-header";
import CategoryAttributesSummaryCards from "./category-attributes-summary-cards";
import CategoryAttributesFilterBar from "./category-attributes-filter-bar";
import CategoryAttributesTable from "./category-attributes-table";
import CategoryAttributesMobileList from "./category-attributes-mobile-list";
import CategoryAttributesEmptyState from "./category-attributes-empty-state";
import CategoryAttributeFormModal from "./category-attributes-form-modal";
import { useCategoryAttributesPage } from "../hooks/useCategoryAttributesPage";
import type { CategoryAttributeListItem } from "../types/category-attributes.types";
import type { CategoryAttributeFormValues } from "../types/category-attributes.form.types";
import {
    createCategoryAttributeRequest,
    updateCategoryAttributeRequest,
} from "../api/category-attributes.api";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import {
    mapFormValuesToCreatePayload,
    mapFormValuesToUpdatePayload,
} from "../utils/category-attributes.form";

const CategoryAttributesPageView = () => {
    const { categoryId = "" } = useParams();

    const {
        data,
        filters,
        loadingAttributes,
        error,
        updateSearch,
        updateDataType,
        updateIsActive,
        updateIsRequired,
        updateIsFilterable,
        updateIsSortable,
        updateShowInCard,
        updateSortBy,
        updateSortOrder,
        clearFilters,
        refetch,
        setPage,
    } = useCategoryAttributesPage(categoryId);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState<"create" | "edit">("create");
    const [selectedAttribute, setSelectedAttribute] =
        useState<CategoryAttributeListItem | null>(null);
    const [submitLoading, setSubmitLoading] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const openCreateModal = () => {
        setModalMode("create");
        setSelectedAttribute(null);
        setSubmitError(null);
        setIsModalOpen(true);
    };

    const openEditModal = (attribute: CategoryAttributeListItem) => {
        setModalMode("edit");
        setSelectedAttribute(attribute);
        setSubmitError(null);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        if (submitLoading) return;
        setIsModalOpen(false);
        setSelectedAttribute(null);
        setSubmitError(null);
    };

    const handleSubmit = async (values: CategoryAttributeFormValues) => {
        try {
            setSubmitLoading(true);
            setSubmitError(null);

            if (modalMode === "create") {
                await createCategoryAttributeRequest(
                    mapFormValuesToCreatePayload(categoryId, values)
                );
            } else if (selectedAttribute) {
                await updateCategoryAttributeRequest({
                    id: selectedAttribute.id,
                    payload: mapFormValuesToUpdatePayload(values),
                });
            }

            closeModal();
            await refetch();
        } catch (err) {
            setSubmitError(handleBackendError(err));
        } finally {
            setSubmitLoading(false);
        }
    };

    if (!categoryId) {
        return (
            <section className={classes.stateWrapper}>
                <div className={classes.stateCard}>
                    <div className={classes.stateIcon}>!</div>
                    <h2 className={classes.stateTitle}>لم يتم تحديد التصنيف</h2>
                    <p className={classes.stateText}>
                        لا يمكن عرض خصائص التصنيف بدون categoryId صالح في الرابط.
                    </p>
                </div>
            </section>
        );
    }

    if (loadingAttributes) {
        return <div>Loading...</div>;
    }

    if (error) {
        return (
            <section className={classes.stateWrapper}>
                <div className={classes.stateCard}>
                    <div className={classes.stateIcon}>!</div>
                    <h2 className={classes.stateTitle}>تعذر تحميل خصائص التصنيف</h2>
                    <p className={classes.stateText}>{error}</p>
                    <button
                        type="button"
                        className={classes.retryButton}
                        onClick={() => void refetch()}
                    >
                        إعادة المحاولة
                    </button>
                </div>
            </section>
        );
    }

    const hasNoData = data.attributes.length === 0;

    return (
        <>
            <section className={classes.page}>
                <CategoryAttributesPageHeader
                    categoryName={data.category?.name || "--"}
                    categoryIsActive={data.category?.isActive ?? false}
                    totalAttributes={data.summary.totalAttributes}
                    onRefresh={() => void refetch()}
                    onAddAttribute={openCreateModal}
                />

                <CategoryAttributesSummaryCards summary={data.summary} />

                <CategoryAttributesFilterBar
                    filters={filters}
                    onSearchChange={updateSearch}
                    onDataTypeChange={updateDataType}
                    onIsActiveChange={updateIsActive}
                    onIsRequiredChange={updateIsRequired}
                    onIsFilterableChange={updateIsFilterable}
                    onIsSortableChange={updateIsSortable}
                    onShowInCardChange={updateShowInCard}
                    onSortByChange={updateSortBy}
                    onSortOrderChange={updateSortOrder}
                    onClearFilters={clearFilters}
                />

                {hasNoData ? (
                    <CategoryAttributesEmptyState />
                ) : (
                    <>
                        <div className={classes.desktopOnly}>
                            <CategoryAttributesTable
                                attributes={data.attributes}
                                onEditAttribute={openEditModal}
                            />
                        </div>

                        <div className={classes.mobileOnly}>
                            <CategoryAttributesMobileList
                                attributes={data.attributes}
                                onEditAttribute={openEditModal}
                            />
                        </div>

                        <Pagination
                            pagination={data.pagination}
                            onPageChange={setPage}
                        />
                    </>
                )}
            </section>

            <CategoryAttributeFormModal
                isOpen={isModalOpen}
                mode={modalMode}
                initialAttribute={selectedAttribute}
                attributes={data.attributes}
                loading={submitLoading}
                onClose={closeModal}
                onSubmit={handleSubmit}
            />

            {submitError ? (
                <div className={classes.submitErrorBox}>{submitError}</div>
            ) : null}
        </>
    );
};

export default CategoryAttributesPageView;