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
import PageViewCard from "../../../components/shared/page-view-card";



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
        <PageViewCard>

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

            {
                loadingStoreApps ?
                    <TableSkeleton /> :
                    <StoreApplicationsTable
                        applications={data.storeApplications} />
            }

            {
                loadingStoreApps ?
                    <MobileListSkeleton /> :
                    <StoreApplicationsMobileList
                        applications={data.storeApplications} />
            }

            {
                loadingStoreApps ?
                    <PaginationSkeleton /> :
                    <Pagination
                        pagination={data.pagination}
                        onPageChange={onPageChange} />
            }

        </PageViewCard>
    );
};
export default StoreApplicationsPageView;