import classes from "./users-page-view.module.css";
import UsersPageHeader from "./users-page-header";
import UsersSummaryCards from "./users-summary-cards";
import UsersFilterBar from "./users-filter-bar";
import UsersTable from "./users-table";
import UsersMobileList from "./users-mobile.list";
import Pagination from "../../../components/pagination/pagination";
import { useUsersPage } from "../hooks/useUsersPage";
import TableSkeleton from "../../../components/ui/skeletons/table-skeleton";
import MobileListSkeleton from "../../../components/ui/skeletons/mobile-list-skeleton";
import SkeletonPage from "../../../components/ui/skeletons/skeleton-page";
import PaginationSkeleton from "../../../components/ui/skeletons/pagination-skeleton";
import Error from "../../../components/error/error";




export default function UsersPageView() {

    const {
        data,
        filters,
        loadingUsers,
        loadingSummary,
        error,
        setPage,
        updateSearch,
        updateStatus,
        updateRole,
        updateCity,
        updateSortBy,
        updateSortOrder,
        clearUsersFilters,
        refetchPage,
    } = useUsersPage();


    const onPageChange = (newPage: number) => {
        setPage(newPage);
    };

    if (loadingSummary && loadingUsers) {

        return <SkeletonPage />
    };

    if (error) {
        return <Error errorMessage={error} refetch={refetchPage} />
    }


    return (
        <section className={classes.page}>

            <UsersPageHeader
                totalUsers={data.summary.totalUsers}
                onRefresh={refetchPage} />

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
                onClearFilters={clearUsersFilters} />

            <div className={classes.desktopOnly}>
                {
                    loadingUsers
                        ? <TableSkeleton />
                        : <UsersTable users={data.users} />
                }
            </div>

            <div className={classes.mobileOnly}>
                {
                    loadingUsers
                        ? <MobileListSkeleton />
                        : <UsersMobileList users={data.users} />
                }
            </div>

            {
                loadingUsers
                    ? <PaginationSkeleton /> :
                    <Pagination
                        pagination={data.pagination}
                        onPageChange={onPageChange}
                    />
            }

        </section>
    );
};