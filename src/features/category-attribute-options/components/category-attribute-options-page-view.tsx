import { useState } from "react";
import { useParams } from "react-router";
import classes from "./category-attribute-options-page-view.module.css";
import Pagination from "../../../components/pagination/pagination";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import {
    createCategoryAttributeOptionRequest,
    updateCategoryAttributeOptionRequest,
} from "../api/category-attribute-options.api";
import CategoryAttributeOptionsPageHeader from "./category-attribute-options-page-header";
import CategoryAttributeOptionsSummaryCards from "./category-attribute-options-summary-cards";
import CategoryAttributeOptionsFilterBar from "./category-attribute-options-filter-bar";
import CategoryAttributeOptionsTable from "./category-attribute-options-table";
import CategoryAttributeOptionsMobileList from "./category-attribute-options-mobile-list";
import CategoryAttributeOptionsEmptyState from "./category-attribute-options-empty-state";
import CategoryAttributeOptionFormModal from "./category-attribute-option-form-modal";
import { useCategoryAttributeOptionsPage } from "../hooks/useCategoryAttributeOptionsPage";
import type { CategoryAttributeOptionListItem } from "../types/category-attribute-options.types";
import type { CategoryAttributeOptionFormValues } from "../types/category-attribute-options.form.types";
import {
    mapFormValuesToCreatePayload,
    mapFormValuesToUpdatePayload,
} from "../utils/category-attribute-options.form";

const CategoryAttributeOptionsPageView = () => {
    const { attributeId = "" } = useParams();

    const {
        data,
        filters,
        loadingOptions,
        error,
        setPage,
        updateSearch,
        updateIsActive,
        updateSortBy,
        updateSortOrder,
        clearFilters,
        refetch,
    } = useCategoryAttributeOptionsPage(attributeId);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState<"create" | "edit">("create");
    const [selectedOption, setSelectedOption] =
        useState<CategoryAttributeOptionListItem | null>(null);
    const [submitLoading, setSubmitLoading] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const openCreateModal = () => {
        setModalMode("create");
        setSelectedOption(null);
        setSubmitError(null);
        setIsModalOpen(true);
    };

    const openEditModal = (option: CategoryAttributeOptionListItem) => {
        setModalMode("edit");
        setSelectedOption(option);
        setSubmitError(null);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        if (submitLoading) return;
        setIsModalOpen(false);
        setSelectedOption(null);
        setSubmitError(null);
    };

    const handleSubmit = async (values: CategoryAttributeOptionFormValues) => {
        try {
            setSubmitLoading(true);
            setSubmitError(null);

            if (modalMode === "create") {
                await createCategoryAttributeOptionRequest(
                    mapFormValuesToCreatePayload(attributeId, values)
                );
            } else if (selectedOption) {
                await updateCategoryAttributeOptionRequest({
                    id: selectedOption.id,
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

    if (!attributeId) {
        return (
            <section className={classes.stateWrapper}>
                <div className={classes.stateCard}>
                    <div className={classes.stateIcon}>!</div>
                    <h2 className={classes.stateTitle}>لم يتم تحديد الخاصية</h2>
                    <p className={classes.stateText}>
                        لا يمكن عرض الخيارات بدون attributeId صالح في الرابط.
                    </p>
                </div>
            </section>
        );
    }

    if (loadingOptions) {
        return <div>Loading...</div>;
    }

    if (error) {
        return (
            <section className={classes.stateWrapper}>
                <div className={classes.stateCard}>
                    <div className={classes.stateIcon}>!</div>
                    <h2 className={classes.stateTitle}>تعذر تحميل الخيارات</h2>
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

    const hasNoData = data.options.length === 0;

    return (
        <>
            <section className={classes.page}>
                <CategoryAttributeOptionsPageHeader
                    attributeName={data.attribute?.name || "--"}
                    dataType={data.attribute?.dataType || "--"}
                    totalOptions={data.summary.totalOptions}
                    onRefresh={() => void refetch()}
                    onAddOption={openCreateModal}
                />

                <CategoryAttributeOptionsSummaryCards summary={data.summary} />

                <CategoryAttributeOptionsFilterBar
                    filters={filters}
                    onSearchChange={updateSearch}
                    onIsActiveChange={updateIsActive}
                    onSortByChange={updateSortBy}
                    onSortOrderChange={updateSortOrder}
                    onClearFilters={clearFilters}
                />

                {hasNoData ? (
                    <CategoryAttributeOptionsEmptyState />
                ) : (
                    <>
                        <div className={classes.desktopOnly}>
                            <CategoryAttributeOptionsTable
                                options={data.options}
                                onEditOption={openEditModal}
                            />
                        </div>

                        <div className={classes.mobileOnly}>
                            <CategoryAttributeOptionsMobileList
                                options={data.options}
                                onEditOption={openEditModal}
                            />
                        </div>

                        <Pagination
                            pagination={data.pagination}
                            onPageChange={setPage}
                        />
                    </>
                )}
            </section>

            <CategoryAttributeOptionFormModal
                isOpen={isModalOpen}
                mode={modalMode}
                initialOption={selectedOption}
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

export default CategoryAttributeOptionsPageView;