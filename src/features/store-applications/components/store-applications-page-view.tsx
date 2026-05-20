import classes from "./store-applications-page-view.module.css";
import Pagination from "../../../components/pagination/pagination";
import StoreApplicationsPageHeader from "./store-applications-page-header";
import StoreApplicationsSummaryCards from "./store-applications-summary-cards";
import StoreApplicationsFilterBar from "./store-applications-filter-bar";
import StoreApplicationsTable from "./store-applications-table";
import StoreApplicationsMobileList from "./store-applications-mobile-list";
import { useStoreApplications } from "../hooks/useStoreApplications";
import SkeletonPage from "../../../components/ui/skeletons/skeleton-page";
import Error from "../../../components/error/error";
import TableSkeleton from "../../../components/ui/skeletons/table-skeleton";
import MobileListSkeleton from "../../../components/ui/skeletons/mobile-list-skeleton";
import PaginationSkeleton from "../../../components/ui/skeletons/pagination-skeleton";



const StoreApplicationsPageView = () => {

    const {
        data,
        filters,
        loadingStoreApps,
        loadingStoreAppsSummary,
        error,
        setPage,
        updateSearch,
        updateStatus,
        updateCity,
        updateSortBy,
        updateSortOrder,
        clearStoreApplicationsFilters,
        refetchPage,
    } = useStoreApplications();


    const onRefresh = () => {
        refetchPage();
    };

    const onPageChange = (newPage: number) => {
        setPage(newPage);
    };


    if (loadingStoreAppsSummary && loadingStoreApps) {

        return <SkeletonPage />
    };

    if (error) {
        return <Error errorMessage={error} refetch={refetchPage} />
    }


    return (
        <section className={classes.page}>

            <StoreApplicationsPageHeader
                totalApplications={data.summary.totalApplications}
                onRefresh={onRefresh} />

            <StoreApplicationsSummaryCards
                summary={data.summary} />

            <StoreApplicationsFilterBar
                filters={filters}
                onSearchChange={updateSearch}
                onStatusChange={updateStatus}
                onCityChange={updateCity}
                onSortByChange={updateSortBy}
                onSortOrderChange={updateSortOrder}
                onClearFilters={clearStoreApplicationsFilters} />

            <div className={classes.desktopOnly}>
                {
                    loadingStoreApps ?
                        <TableSkeleton /> :
                        <StoreApplicationsTable
                            applications={data.storeApplications} />
                }
            </div>

            <div className={classes.mobileOnly}>
                {
                    loadingStoreApps ?
                        <MobileListSkeleton /> :
                        <StoreApplicationsMobileList
                            applications={data.storeApplications} />
                }
            </div>

            {
                loadingStoreApps ?
                    <PaginationSkeleton /> :
                    <Pagination
                        pagination={data.pagination}
                        onPageChange={onPageChange} />
            }

        </section>
    );
};
export default StoreApplicationsPageView;