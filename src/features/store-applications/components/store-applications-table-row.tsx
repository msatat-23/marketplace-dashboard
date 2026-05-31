import classes from "./store-applications-table-row.module.css";
import type { StoreApplicationListItem } from "../types/store-applications.types";
import { formatDate } from "../../../app/utils/formatDate";
import ViewBtn from "../../../components/btns/viewBtn";
import { useNavigate } from "react-router";

type StoreApplicationsTableRowProps = {
    application: StoreApplicationListItem;
};


export default function StoreApplicationsTableRow(
    {
        application,
    }: StoreApplicationsTableRowProps) {

    const navigate = useNavigate();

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
                <ViewBtn
                    title="عرض"
                    onClick={() => navigate(`/store-applications/${application.id}`)} />
            </td>

        </tr>
    );
}