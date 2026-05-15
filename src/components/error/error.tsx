import classes from "./error.module.css";


type ErrorType = {
    mainPageError: string;
    refetch: () => Promise<void>;
};

const Error = ({ mainPageError, refetch }: ErrorType) => {


    return (
        <section className={classes.stateWrapper}>
            <div className={classes.stateCard}>
                <div className={classes.stateIcon}>!</div>
                <h2 className={classes.stateTitle}>
                    تعذر تحميل الصفحة الرئيسية
                </h2>
                <p className={classes.stateText}>
                    {
                        mainPageError ||
                        "حدث خطأ أثناء تحميل الصفحة"
                    }
                </p>
                <button
                    type="button"
                    className={classes.retryButton}
                    onClick={() => void refetch()}>
                    إعادة المحاولة
                </button>
            </div>
        </section>)
};
export default Error;
