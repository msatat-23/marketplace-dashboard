import Skeleton from "../skeleton";
import classes from "./pagination-skeleton.module.css";



const PaginationSkeleton = () => {


    const pages = Array.from({ length: 5 }, (_, index) => index);

    return <div className={classes.paginationWrapper}>

        <div className={classes.paginationButton} >
            <Skeleton
                width="100px"
                radius="12px" />
        </div>

        <div className={classes.pages}>
            {
                pages.map((pageNumber) => (
                    <Skeleton radius="12px">
                        <div
                            key={pageNumber}
                            className={classes.pageButton}>
                            {pageNumber}
                        </div>
                    </Skeleton>))
            }
        </div>

        <div className={classes.paginationButton}>
            <Skeleton
                width="100px"
                radius="12px" />
        </div>
    </div>

};
export default PaginationSkeleton;