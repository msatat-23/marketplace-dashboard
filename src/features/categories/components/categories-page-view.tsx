import Pagination from "../../../components/pagination/pagination";
import CategoriesPageHeader from "./categories-page-header";
import CategoriesSummaryCards from "./categories-summary-cards";
import CategoriesFilterBar from "./categories-filter-bar";
import CategoriesTable from "./categories-table";
import CategoriesMobileList from "./categories-mobile-list";
import { useCategoriesPage } from "../hooks/useCategoriesPage";
import Error from "../../../components/error/error";
import SkeletonPage from "../../../components/ui/skeletons/skeleton-page";
import { useCategoryModal } from "../hooks/useCategoryModal";
import CategoryModalPortal from "./category-modal-portal";
import PageViewCard from "../../../components/shared/page-view-card";
import TableSkeleton from "../../../components/ui/skeletons/table-skeleton";
import MobileListSkeleton from "../../../components/ui/skeletons/mobile-list-skeleton";
import PaginationSkeleton from "../../../components/ui/skeletons/pagination-skeleton";

const CategoriesPageView = () => {


    const {
        data,
        filters,
        loadingCategories,
        loadingSummary,
        error,
        updateSearch,
        updateParentFilter,
        updateParentId,
        updateIsActive,
        updateShowOnHome,
        updateSortBy,
        updateSortOrder,
        clearCategoriesFilters,
        refetchPage,
        setPage,
    } = useCategoriesPage();


    const {
        modal,
        actions,
    } = useCategoryModal(refetchPage);


    if (loadingCategories && loadingSummary) {
        return <SkeletonPage />
    }

    if (error) {
        return <Error errorMessage={error} refetch={refetchPage} />
    }



    return (

        <>

            <PageViewCard>

                <CategoriesPageHeader
                    totalCategories={data.summary.totalCategories}
                    onRefresh={() => void refetchPage()}
                    onAddCategory={actions.openCreate} />

                <CategoriesSummaryCards summary={data.summary} />

                <CategoriesFilterBar
                    filters={filters}
                    onSearchChange={updateSearch}
                    onParentFilterChange={updateParentFilter}
                    onParentIdChange={updateParentId}
                    onIsActiveChange={updateIsActive}
                    onShowOnHomeChange={updateShowOnHome}
                    onSortByChange={updateSortBy}
                    onSortOrderChange={updateSortOrder}
                    onClearFilters={clearCategoriesFilters} />


                {
                    loadingCategories
                        ? <TableSkeleton />
                        : <CategoriesTable
                            categories={data.categories}
                            onEditCategory={actions.openEdit} />
                }

                {
                    loadingCategories
                        ? <MobileListSkeleton />
                        : <CategoriesMobileList
                            categories={data.categories}
                            onEditCategory={actions.openEdit} />
                }

                {
                    loadingCategories
                        ? <PaginationSkeleton />
                        : <Pagination
                            pagination={data.pagination}
                            onPageChange={setPage} />
                }

            </PageViewCard>

            <CategoryModalPortal
                modal={modal}
                actions={actions}
                categories={data.categories} />

        </>
    );
};

export default CategoriesPageView;