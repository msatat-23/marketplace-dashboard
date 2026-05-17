import classes from "./users-page-view.module.css";
import UsersPageHeader from "./users-page-header";
import UsersSummaryCards from "./users-summary-cards";
import UsersFilterBar from "./users-filter-bar";
import UsersTable from "./users-table";
import UsersMobileList from "./users-mobile.list";
import Pagination from "../../../components/pagination/pagination";
import { useUsersFilters } from "../hooks/useUsersFilter";
import { initialFilters } from "../constants/users-initial-filters";
import { data } from "../constants/users-mock-data";






export default function UsersPageView() {


    const {
        filters,
        updateSearch,
        updateStatus,
        updateRole,
        updateCity,
        updateSortBy,
        updateSortOrder,
        clearFilters,
    } = useUsersFilters(initialFilters);


    const onRefresh = () => {
        console.log("refresh");
    };

    const onPageChange = () => {
        console.log("page changed");
    };

    return (
        <section className={classes.page}>

            <UsersPageHeader
                totalUsers={data.summary.totalUsers}
                onRefresh={onRefresh} />

            <UsersSummaryCards
                summary={data.summary} />

            <UsersFilterBar
                filters={filters}
                onSearchChange={updateSearch}
                onStatusChange={updateStatus}
                onRoleChange={updateRole}
                onCityChange={updateCity}
                onSortByChange={updateSortBy}
                onSortOrderChange={updateSortOrder}
                onClearFilters={clearFilters} />

            <div className={classes.desktopOnly}>
                <UsersTable users={data.users} />
            </div>

            <div className={classes.mobileOnly}>
                <UsersMobileList users={data.users} />
            </div>

            <Pagination
                pagination={data.pagination}
                onPageChange={onPageChange} />

        </section>
    );
};