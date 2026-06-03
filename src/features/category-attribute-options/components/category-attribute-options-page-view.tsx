import { useParams } from "react-router";
import Pagination from "../../../components/pagination/pagination";
import Error from "../../../components/error/error";
import SkeletonPage from "../../../components/ui/skeletons/skeleton-page";
import TableSkeleton from "../../../components/ui/skeletons/table-skeleton";
import MobileListSkeleton from "../../../components/ui/skeletons/mobile-list-skeleton";
import PaginationSkeleton from "../../../components/ui/skeletons/pagination-skeleton";
import PageViewCard from "../../../components/shared/page-view-card";
import { useCategoryAttributeOptionsPage } from "../hooks/useCategoryAttributeOptionsPage";
import { useCategoryAttributeOptionModal } from "../hooks/useCategoryAttributeOptionModal";
import CategoryAttributeOptionsPageHeader from "./category-attribute-options-page-header";
import CategoryAttributeOptionsSummaryCards from "./category-attribute-options-summary-cards";
import CategoryAttributeOptionsFilterBar from "./category-attribute-options-filter-bar";
import CategoryAttributeOptionsTable from "./category-attribute-options-table";
import CategoryAttributeOptionsMobileList from "./category-attribute-options-mobile-list";
import CategoryAttributeOptionModalPortal from "./category-attribute-option-modal-portal";
import GetBackBtn from "../../../components/btns/get-back-btn";

const CategoryAttributeOptionsPageView = () => {
    const { attributeId = "" } = useParams();

    const {
        data,
        filters,
        loadingOptions,
        loadingSummary,
        error,
        updateSearch,
        updateIsActive,
        updateSortBy,
        updateSortOrder,
        clearFilters,
        refetchPage,
        setPage,
    } = useCategoryAttributeOptionsPage(attributeId);

    const { modal, actions } =
        useCategoryAttributeOptionModal(
            attributeId,
            refetchPage
        );

    if (!attributeId) {
        return (
            <Error
                errorMessage="لم يتم تحديد الخاصية الحالية."
                refetch={refetchPage} />
        );
    }

    if (loadingOptions && loadingSummary) {
        return <SkeletonPage />;
    }

    if (error) {
        return <Error
            errorMessage={error}
            refetch={refetchPage} />;
    }

    return (
        <>
            <PageViewCard>

                <GetBackBtn />

                <CategoryAttributeOptionsPageHeader
                    attributeName={data.attribute?.name ?? "--"}
                    dataType={data.attribute?.dataType ?? "--"}
                    totalOptions={data.summary.totalOptions}
                    onRefresh={() => void refetchPage()}
                    onAddOption={actions.openCreate} />

                <CategoryAttributeOptionsSummaryCards
                    summary={data.summary} />

                <CategoryAttributeOptionsFilterBar
                    filters={filters}
                    onSearchChange={updateSearch}
                    onIsActiveChange={updateIsActive}
                    onSortByChange={updateSortBy}
                    onSortOrderChange={updateSortOrder}
                    onClearFilters={clearFilters} />

                {
                    loadingOptions
                        ? <TableSkeleton />
                        : <CategoryAttributeOptionsTable
                            options={data.options}
                            onEditOption={actions.openEdit} />
                }

                {
                    loadingOptions
                        ? <MobileListSkeleton />
                        : <CategoryAttributeOptionsMobileList
                            options={data.options}
                            onEditOption={actions.openEdit} />
                }

                {
                    loadingOptions
                        ? <PaginationSkeleton />
                        : <Pagination
                            pagination={data.pagination}
                            onPageChange={setPage} />
                }

            </PageViewCard>

            <CategoryAttributeOptionModalPortal
                modal={modal}
                actions={actions} />

        </>
    );
};

export default CategoryAttributeOptionsPageView;