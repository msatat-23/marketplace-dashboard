import { useParams } from "react-router";
import Pagination from "../../../components/pagination/pagination";
import Error from "../../../components/error/error";
import SkeletonPage from "../../../components/ui/skeletons/skeleton-page";
import TableSkeleton from "../../../components/ui/skeletons/table-skeleton";
import MobileListSkeleton from "../../../components/ui/skeletons/mobile-list-skeleton";
import PaginationSkeleton from "../../../components/ui/skeletons/pagination-skeleton";
import PageViewCard from "../../../components/shared/page-view-card";
import { useCategoryAttributesPage } from "../hooks/useCategoryAttributesPage";
import { useCategoryAttributeModal } from "../hooks/useCategoryAttributeModal";
import CategoryAttributesPageHeader from "./category-attributes-page-header";
import CategoryAttributesSummaryCards from "./category-attributes-summary-cards";
import CategoryAttributesFilterBar from "./category-attributes-filter-bar";
import CategoryAttributesTable from "./category-attributes-table";
import CategoryAttributesMobileList from "./category-attributes-mobile-list";
import CategoryAttributeModalPortal from "./category-attribute-modal.portal";
import GetBackBtn from "../../../components/btns/get-back-btn";

const CategoryAttributesPageView = () => {
    
    const { categoryId = "" } = useParams();

    const {
        data,
        filters,
        loadingAttributes,
        loadingSummary,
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
        clearCategoryAttributesFilters,
        refetchPage,
        setPage,
    } = useCategoryAttributesPage(categoryId);

    const {
        modal,
        actions,
    } = useCategoryAttributeModal(categoryId, refetchPage);


    if (!categoryId) {
        return (
            <Error
                errorMessage="لم يتم تحديد التصنيف الحالي."
                refetch={refetchPage} />
        );
    }

    if (loadingAttributes && loadingSummary) {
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

                <CategoryAttributesPageHeader
                    categoryName={data.category?.name ?? "--"}
                    categoryIsActive={data.category?.isActive ?? false}
                    totalAttributes={data.summary.totalAttributes}
                    onRefresh={() => void refetchPage()}
                    onAddAttribute={actions.openCreate} />

                <CategoryAttributesSummaryCards
                    summary={data.summary} />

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
                    onClearFilters={clearCategoryAttributesFilters} />

                {
                    loadingAttributes
                        ? <TableSkeleton />
                        : <CategoryAttributesTable
                            attributes={data.attributes}
                            onEditAttribute={actions.openEdit} />
                }

                {
                    loadingAttributes
                        ? <MobileListSkeleton />
                        : <CategoryAttributesMobileList
                            attributes={data.attributes}
                            onEditAttribute={actions.openEdit} />
                }

                {
                    loadingAttributes
                        ? <PaginationSkeleton />
                        : <Pagination
                            pagination={data.pagination}
                            onPageChange={setPage} />
                }

            </PageViewCard>

            <CategoryAttributeModalPortal
                modal={modal}
                actions={actions}
                attributes={data.attributes} />

        </>
    );
};

export default CategoryAttributesPageView;