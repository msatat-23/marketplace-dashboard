import classes from "./field-wrapper.module.css";

type FieldWrapperProps = {
    label: string;
    children?: React.ReactNode;
};


const FieldWrapper = (
    {
        label,
        children,
    }: FieldWrapperProps) => {

    return (
        <div className={classes.field}>
            <label className={classes.label}>{label}</label>
            {children}
        </div>
    );
};
export default FieldWrapper;