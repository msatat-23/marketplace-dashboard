import Pagination from "../../../components/pagination/pagination";
import StoresPageHeader from "./stores-page-header";
import StoresSummaryCards from "./stores-summary-cards";
import StoresFilterBar from "./stores-filter-bar";
import StoresTable from "./stores-table";
import StoresMobileList from "./stores-mobile-list";
import { useStoresPage } from "../hooks/useStoresPage";
import SkeletonPage from "../../../components/ui/skeletons/skeleton-page";
import Error from "../../../components/error/error";
import TableSkeleton from "../../../components/ui/skeletons/table-skeleton";
import MobileListSkeleton from "../../../components/ui/skeletons/mobile-list-skeleton";
import PaginationSkeleton from "../../../components/ui/skeletons/pagination-skeleton";
import PageViewCard from "../../../components/shared/page-view-card";

const StoresPageView = () => {

    const {
        data,
        filters,
        loadingStores,
        loadingSummary,
        error,
        updateSearch,
        updateStatus,
        updateCity,
        updateIsVerified,
        updateSortBy,
        updateSortOrder,
        clearFilters,
        refetch,
        setPage,
    } = useStoresPage();

    if (loadingStores && loadingSummary) {

        return <SkeletonPage />
    };

    if (error) {
        return <Error errorMessage={error} refetch={refetch} />
    }


    return (
        <PageViewCard>

            <StoresPageHeader
                totalStores={data.summary.totalStores}
                onRefresh={() => void refetch()} />

            <StoresSummaryCards
                summary={data.summary} />

            <StoresFilterBar
                filters={filters}
                onSearchChange={updateSearch}
                onStatusChange={updateStatus}
                onCityChange={updateCity}
                onIsVerifiedChange={updateIsVerified}
                onSortByChange={updateSortBy}
                onSortOrderChange={updateSortOrder}
                onClearFilters={clearFilters} />

            {
                loadingStores ?
                    <TableSkeleton /> :
                    <StoresTable stores={data.stores} />
            }

            {
                loadingStores ?
                    <MobileListSkeleton /> :
                    <StoresMobileList stores={data.stores} />
            }

            {
                loadingStores ?
                    <PaginationSkeleton /> :
                    <Pagination
                        pagination={data.pagination}
                        onPageChange={setPage} />
            }

        </PageViewCard>
    );
};

export default StoresPageView;