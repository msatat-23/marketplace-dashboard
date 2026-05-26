import type { ReactNode } from "react";
import classes from "./filter-bar-card.module.css";
import ClearFiltersButton from "./clear-filters-btn";


type FilterBarCardProps = {

    children: ReactNode;
    onClearFilters: () => void;
};

const FilterBarCard = (
    { children, onClearFilters }: FilterBarCardProps) => {




    return (
        <section className={classes.filterBar}>

            <div className={classes.grid}>
                {children}
            </div>

            <div className={classes.actions}>
                <ClearFiltersButton
                    onClick={onClearFilters} />
            </div>

        </section>
    );

};
export default FilterBarCard;