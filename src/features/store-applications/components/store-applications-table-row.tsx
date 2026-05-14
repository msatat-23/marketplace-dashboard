import classes from "./store-applications-table-row.module.css";
import type { StoreApplicationListItem } from "../types/store-applications.types";

type StoreApplicationsTableRowProps = {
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

export default function StoreApplicationsTableRow({
    application,
}: StoreApplicationsTableRowProps) {
    return (
        <tr>
            <td>
                <div className={classes.applicationInfo}>
                    <p className={classes.name}>{application.name}</p>
                    <div className={classes.metaRow}>
                        <span className={classes.metaText}>{application.storeType}</span>
                        <span className={classes.metaDivider}>•</span>
                        <span className={classes.metaText}>
                            #{application.id.slice(0, 8)}
                        </span>
                    </div>
                </div>
            </td>

            <td>
                <div className={classes.applicantInfo}>
                    <p className={classes.applicantName}>
                        {application.applicant.fullName}
                    </p>
                    <span className={classes.applicantMeta}>
                        {application.applicant.phone}
                    </span>
                    <span className={classes.applicantMeta}>
                        {application.applicant.email || "--"}
                    </span>
                </div>
            </td>

            <td>{application.cityName}</td>

            <td>
                <span
                    className={`${classes.badge} ${classes[application.status]}`}
                >
                    {application.status}
                </span>
            </td>

            <td>{formatDate(application.createdAt)}</td>
            <td>{formatDate(application.submittedAt)}</td>
            <td>{formatDate(application.reviewedAt)}</td>

            <td>
                <button type="button" className={classes.viewButton}>
                    عرض
                </button>
            </td>
        </tr>
    );
}