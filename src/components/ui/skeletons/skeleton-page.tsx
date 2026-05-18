import MobileListSkeleton from "./mobile-list-skeleton";
import PageHeaderSkeleton from "./page-header-skeleton";
import PaginationSkeleton from "./pagination-skeleton";
import SearchBarSkeleton from "./search-bar-skeleton";
import classes from "./skeleton-page.module.css";
import SummaryCardsSkeleton from "./summary-cards-skeleton";
import TableSkeleton from "./table-skeleton";


const SkeletonPage = () => {


    return <section className={classes.page}>

        <PageHeaderSkeleton />

        <SummaryCardsSkeleton />

        <SearchBarSkeleton />

        <div className={classes.desktopOnly}>
            <TableSkeleton />
        </div>

        <div className={classes.mobileOnly}>
            <MobileListSkeleton />
        </div>

        <PaginationSkeleton />

    </section>

};
export default SkeletonPage;