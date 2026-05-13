import classes from "./users-page-view.module.css";
import UsersPageHeader from "./users-page-header";
import UsersSummaryCards from "./users-summary-cards";
import UsersFilterBar from "./users-filter-bar";
import UsersTable from "./users-table";
import UsersMobileList from "./users-mobile.list";
import Pagination from "../../../components/pagination/pagination";
import type { UsersFilters, UsersPageData } from "../types/users.types";

type UsersPageViewProps = {
    data: UsersPageData;
    filters: UsersFilters;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: UsersFilters["status"]) => void;
    onRoleChange: (value: UsersFilters["role"]) => void;
    onCityChange: (value: string) => void;
    onSortByChange: (value: UsersFilters["sortBy"]) => void;
    onSortOrderChange: (value: UsersFilters["sortOrder"]) => void;
    onClearFilters: () => void;
    onRefresh: () => void;
    onPageChange: (page: number) => void;
};

export default function UsersPageView({
    data,
    filters,
    onSearchChange,
    onStatusChange,
    onRoleChange,
    onCityChange,
    onSortByChange,
    onSortOrderChange,
    onClearFilters,
    onRefresh,
    onPageChange,
}: UsersPageViewProps) {
    return (
        <section className={classes.page}>
            <UsersPageHeader
                totalUsers={data.summary.totalUsers}
                onRefresh={onRefresh}
            />

            <UsersSummaryCards summary={data.summary} />

            <UsersFilterBar
                filters={filters}
                onSearchChange={onSearchChange}
                onStatusChange={onStatusChange}
                onRoleChange={onRoleChange}
                onCityChange={onCityChange}
                onSortByChange={onSortByChange}
                onSortOrderChange={onSortOrderChange}
                onClearFilters={onClearFilters}
            />

            <div className={classes.desktopOnly}>
                <UsersTable users={data.users} />
            </div>

            <div className={classes.mobileOnly}>
                <UsersMobileList users={data.users} />
            </div>

            <Pagination
                pagination={data.pagination}
                onPageChange={onPageChange}
            />
        </section>
    );
}