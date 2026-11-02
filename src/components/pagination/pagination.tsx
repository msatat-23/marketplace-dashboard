import classes from "./pagination.module.css";
import type { PaginationMeta } from "../../app/types/paginationTypes";
import { createPaginationRange } from "../../app/utils/pagination";

type PaginationProps = {
    pagination: PaginationMeta;
    onPageChange: (page: number) => void;
};

const Pagination = (
    {
        pagination,
        onPageChange,
    }: PaginationProps) => {


    const { page, totalPages } = pagination;

    const pages = createPaginationRange(page, totalPages);

    if (totalPages <= 1) return null;


    return (
        <div className={classes.paginationWrapper}>

            <button
                type="button"
                className={classes.paginationButton}
                disabled={page === 1}
                onClick={() => onPageChange(page - 1)} >
                السابق
            </button>

            <div className={classes.pages}>
                {
                    pages.map((pageNumber) => (
                        <button
                            key={pageNumber}
                            type="button"
                            className={`${classes.pageButton} ${page === pageNumber ? classes.pageButtonActive : ""}`}
                            onClick={() => onPageChange(pageNumber)}>
                            {pageNumber}
                        </button>))
                }
            </div>

            <button
                type="button"
                className={classes.paginationButton}
                disabled={page === totalPages}
                onClick={() => onPageChange(page + 1)}>
                التالي
            </button>

        </div>
    );
};
export default Pagination;