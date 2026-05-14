import classes from "./store-application-card.module.css";
import type { StoreApplicationListItem } from "../types/store-applications.types";

type StoreApplicationCardProps = {
    application: StoreApplicationListItem;
};

const formatDate = (value: string | null) => {
    if (!value) return "--";

    return new Intl.DateTimeFormat("ar-EG", {
        year: "numeric",
        month: "short",
        day: "numeric",
    }).format(new Date(value));
};

export default function StoreApplicationCard({
    application,
}: StoreApplicationCardProps) {
    return (
        <article className={classes.card}>
            <div className={classes.top}>
                <div>
                    <h3 className={classes.name}>{application.name}</h3>
                    <p className={classes.meta}>
                        {application.storeType} • #{application.id.slice(0, 8)}
                    </p>
                </div>

                <span className={`${classes.badge} ${classes[application.status]}`}>
                    {application.status}
                </span>
            </div>

            <div className={classes.details}>
                <p className={classes.detailItem}>
                    مقدم الطلب: {application.applicant.fullName}
                </p>
                <p className={classes.detailItem}>
                    الهاتف: {application.applicant.phone}
                </p>
                <p className={classes.detailItem}>
                    الإيميل: {application.applicant.email || "--"}
                </p>
                <p className={classes.detailItem}>المدينة: {application.cityName}</p>
                <p className={classes.detailItem}>
                    تاريخ الإنشاء: {formatDate(application.createdAt)}
                </p>
                <p className={classes.detailItem}>
                    تاريخ الإرسال: {formatDate(application.submittedAt)}
                </p>
            </div>

            <button type="button" className={classes.viewButton}>
                عرض الطلب
            </button>
        </article>
    );
}