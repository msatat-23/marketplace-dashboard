import classes from "./clear-filters-btn.module.css";

type ClearFiltersButtonProps = {
    onClick: () => void;
};

const ClearFiltersButton = (
    {
        onClick,
    }: ClearFiltersButtonProps) => {

    return (
        <button
            type="button"
            className={classes.clearButton}
            onClick={onClick}>
            مسح الفلاتر
        </button>
    );
};

export default ClearFiltersButton;