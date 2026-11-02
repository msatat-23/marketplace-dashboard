import Skeleton from "../skeleton";
import classes from "./pagination-skeleton.module.css";



const PaginationSkeleton = () => {


    const pages = Array.from({ length: 5 }, (_, index) => index);

    return <div className={classes.paginationWrapper}>

        <Skeleton
            width="100px"
            height="42px"
            radius="12px" />

        <div className={classes.pages}>
            {
                pages.map((pageNumber) => (
                    <Skeleton
                        key={pageNumber}
                        width="42px"
                        height="42px"
                        radius="12px" />))
            }
        </div>

        <Skeleton
            width="100px"
            height="42px"
            radius="12px" />

    </div>

};
export default PaginationSkeleton;