import classes from "./app-input-error.module.css";



type AppInputErrorProps = {
    error: string | null | undefined;
};


const AppInputError = (
    {
        error
    }: AppInputErrorProps) => {


    if (!error) return null;


    return (
        <span className={classes.errorText}>
            {error}
        </span>
    );
};

export default AppInputError
