import classes from "./store-applications-page-header.module.css";

type StoreApplicationsPageHeaderProps = {
    totalApplications: number;
    onRefresh: () => void;
};

export default function StoreApplicationsPageHeader({
    totalApplications,
    onRefresh,
}: StoreApplicationsPageHeaderProps) {
    return (
        <section className={classes.header}>
            <div>
                <h1 className={classes.title}>طلبات المتاجر</h1>
                <p className={classes.subtitle}>
                    مراجعة وإدارة طلبات إنشاء المتاجر داخل المنصة
                </p>
            </div>

            <div className={classes.actions}>
                <span className={classes.countBadge}>
                    إجمالي الطلبات: {totalApplications}
                </span>

                <button
                    type="button"
                    className={classes.refreshButton}
                    onClick={onRefresh}
                >
                    تحديث
                </button>
            </div>
        </section>
    );
}