import classes from "./store-applications-page-view.module.css";
import Pagination from "../../../components/pagination/pagination";
import type {
    StoreApplicationsFilters,
    StoreApplicationsPageData,
} from "../types/store-applications.types";
import StoreApplicationsPageHeader from "./store-applications-page-header";
import StoreApplicationsSummaryCards from "./store-applications-summary-cards";
import StoreApplicationsFilterBar from "./store-applications-filter-bar";
import StoreApplicationsTable from "./store-applications-table";
import StoreApplicationsMobileList from "./store-applications-mobile-list";


type StoreApplicationsPageViewProps = {
    data: StoreApplicationsPageData;
    filters: StoreApplicationsFilters;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: StoreApplicationsFilters["status"]) => void;
    onCityChange: (value: string) => void;
    onSortByChange: (value: StoreApplicationsFilters["sortBy"]) => void;
    onSortOrderChange: (value: StoreApplicationsFilters["sortOrder"]) => void;
    onClearFilters: () => void;
    onRefresh: () => void;
    onPageChange: (page: number) => void;
};

export default function StoreApplicationsPageView({
    data,
    filters,
    onSearchChange,
    onStatusChange,
    onCityChange,
    onSortByChange,
    onSortOrderChange,
    onClearFilters,
    onRefresh,
    onPageChange,
}: StoreApplicationsPageViewProps) {



    return (
        <section className={classes.page}>

            <StoreApplicationsPageHeader
                totalApplications={data.summary.totalApplications}
                onRefresh={onRefresh} />

            <StoreApplicationsSummaryCards
                summary={data.summary} />

            <StoreApplicationsFilterBar
                filters={filters}
                onSearchChange={onSearchChange}
                onStatusChange={onStatusChange}
                onCityChange={onCityChange}
                onSortByChange={onSortByChange}
                onSortOrderChange={onSortOrderChange}
                onClearFilters={onClearFilters}
            />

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
}