import classes from "./users-page-header.module.css";

type UsersPageHeaderProps = {
    totalUsers: number;
    onRefresh: () => void;
};

export default function UsersPageHeader({
    totalUsers,
    onRefresh,
}: UsersPageHeaderProps) {
    return (
        <section className={classes.header}>
            <div>
                <h1 className={classes.title}>إدارة المستخدمين</h1>
                <p className={classes.subtitle}>
                    عرض وإدارة حسابات المستخدمين داخل المنصة
                </p>
            </div>

            <div className={classes.actions}>
                <span className={classes.countBadge}>
                    إجمالي المستخدمين: {totalUsers}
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