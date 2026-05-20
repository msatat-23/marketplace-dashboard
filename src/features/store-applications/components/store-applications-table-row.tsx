import classes from "./store-applications-table-row.module.css";
import type { StoreApplicationListItem } from "../types/store-applications.types";

type StoreApplicationsTableRowProps = {
    application: StoreApplicationListItem;
};

const dateFormatter = new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
});

export default function StoreApplicationsTableRow(
    {
        application,
    }: StoreApplicationsTableRowProps) {

    const formatDate = (value: string | null) => {

        if (!value) return "--";

        return dateFormatter.format(new Date(value));

    };

    return (
        <tr>

            <td>
                <div className={classes.applicationInfo}>

                    <p className={classes.name}>
                        {application.name}
                    </p>
                    <span className={classes.metaText}>
                        {application.storeType}
                    </span>

                </div>
            </td>

            <td>
                <div className={classes.applicantInfo}>

                    <p className={classes.applicantName}>
                        {application.user.fullName}
                    </p>

                    <span className={classes.applicantMeta} dir="ltr">
                        {application.user.phone}
                    </span>

                    <span className={classes.applicantMeta}>
                        {application.user.email || "--"}
                    </span>

                </div>
            </td>

            <td>
                {application.city.name}
            </td>

            <td>
                <span className={`${classes.badge} ${classes[application.status]}`} >
                    {application.status}
                </span>
            </td>

            <td>
                {formatDate(application.createdAt)}
            </td>

            <td>
                {formatDate(application.submittedAt)}
            </td>

            <td>
                {formatDate(application.reviewedAt)}
            </td>

            <td>
                <button type="button" className={classes.viewButton}>
                    عرض
                </button>
            </td>

        </tr>
    );
}