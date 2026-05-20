import classes from "./stores-page-view.module.css";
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
        <section className={classes.page}>

            <StoresPageHeader
                totalStores={data.summary.totalStores}
                onRefresh={() => void refetch()} />

            <StoresSummaryCards summary={data.summary} />

            <StoresFilterBar
                filters={filters}
                onSearchChange={updateSearch}
                onStatusChange={updateStatus}
                onCityChange={updateCity}
                onIsVerifiedChange={updateIsVerified}
                onSortByChange={updateSortBy}
                onSortOrderChange={updateSortOrder}
                onClearFilters={clearFilters} />

            <div className={classes.desktopOnly}>
                {
                    loadingStores ?
                        <TableSkeleton /> :
                        <StoresTable stores={data.stores} />
                }
            </div>

            <div className={classes.mobileOnly}>
                {
                    loadingStores ?
                        <MobileListSkeleton /> :
                        <StoresMobileList stores={data.stores} />
                }
            </div>

            {
                loadingStores ?
                    <PaginationSkeleton /> :
                    <Pagination
                        pagination={data.pagination}
                        onPageChange={setPage} />
            }

        </section>
    );
};

export default StoresPageView;