import Pagination from "../../../components/pagination/pagination";
import ListingsPageHeader from "./listings-page-header";
import ListingsSummaryCards from "./listings-summary-cards";
import ListingsFilterBar from "./listings-filter-bar";
import ListingsTable from "./listings-table";
import ListingsMobileList from "./listings-mobile-list";
import { useListingsPage } from "../hooks/useListingsPage";
import SkeletonPage from "../../../components/ui/skeletons/skeleton-page";
import Error from "../../../components/error/error";
import TableSkeleton from "../../../components/ui/skeletons/table-skeleton";
import MobileListSkeleton from "../../../components/ui/skeletons/mobile-list-skeleton";
import PaginationSkeleton from "../../../components/ui/skeletons/pagination-skeleton";
import PageViewCard from "../../../components/shared/page-view-card";

const ListingsPageView = () => {


    const {
        data,
        filters,
        loadingListings,
        loadingListingsSummary,
        error,
        setPage,
        updateSearch,
        updateStatus,
        updateSellerType,
        updateSortBy,
        updateSortOrder,
        clearFilters,
        refetchPage,
    } = useListingsPage();


    const onRefresh = () => {
        refetchPage();
    };


    const onPageChange = (newPage: number) => {
        setPage(newPage);
    };

    if (loadingListingsSummary && loadingListings) {
        return <SkeletonPage />;
    }

    if (error) {
        return <Error errorMessage={error} refetch={refetchPage} />;
    }

    return (
        <PageViewCard>

            <ListingsPageHeader
                totalListings={data.summary.totalListings}
                onRefresh={onRefresh} />

            <ListingsSummaryCards summary={data.summary} />

            <ListingsFilterBar
                filters={filters}
                onSearchChange={updateSearch}
                onStatusChange={updateStatus}
                onSellerTypeChange={updateSellerType}
                onSortByChange={updateSortBy}
                onSortOrderChange={updateSortOrder}
                onClearFilters={clearFilters} />

            {
                loadingListings
                    ? <TableSkeleton />
                    : <ListingsTable listings={data.listings} />

            }

            {
                loadingListings
                    ? <MobileListSkeleton />
                    : <ListingsMobileList listings={data.listings} />
            }


            {
                loadingListings
                    ? <PaginationSkeleton />
                    : <Pagination
                        pagination={data.pagination}
                        onPageChange={onPageChange} />
            }

        </PageViewCard>
    );
};

export default ListingsPageView;