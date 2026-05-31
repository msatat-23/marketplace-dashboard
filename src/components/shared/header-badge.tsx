import classes from "./header-badge.module.css";



type HeaderBadgeProps = {
    property: string;
    value: string | number;
};


const HeaderBadge = (
    {
        property,
        value
    }: HeaderBadgeProps) => {


    return (
        <span className={classes.badge}>
            {property}: {value}
        </span>
    );
};

export default HeaderBadge
