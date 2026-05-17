import classes from "./store-applications-page-view.module.css";
import Pagination from "../../../components/pagination/pagination";
import StoreApplicationsPageHeader from "./store-applications-page-header";
import StoreApplicationsSummaryCards from "./store-applications-summary-cards";
import StoreApplicationsFilterBar from "./store-applications-filter-bar";
import StoreApplicationsTable from "./store-applications-table";
import StoreApplicationsMobileList from "./store-applications-mobile-list";
import { data } from "../constants/store-applications-mock-data";
import { useStoreApplicationsFilters } from "../hooks/useStoreApplicationsFilters";
import { initialFilters } from "../constants/store-applications-initial-filters";



const StoreApplicationsPageView = () => {


    const {
        filters,
        updateSearch,
        updateStatus,
        updateCity,
        updateSortBy,
        updateSortOrder,
        clearFilters,
    } = useStoreApplicationsFilters(initialFilters);



    const onRefresh = () => {
        console.log("refresh");
    };

    const onPageChange = () => {
        console.log("page changed");
    };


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
                onClearFilters={clearFilters} />

            <div className={classes.desktopOnly}>
                <StoreApplicationsTable
                    applications={data.applications} />
            </div>

            <div className={classes.mobileOnly}>
                <StoreApplicationsMobileList
                    applications={data.applications} />
            </div>

            <Pagination
                pagination={data.pagination}
                onPageChange={onPageChange} />

        </section>
    );
};
export default StoreApplicationsPageView;