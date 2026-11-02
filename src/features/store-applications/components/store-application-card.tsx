import classes from "./store-application-card.module.css";
import type { StoreApplicationListItem } from "../types/store-applications.types";
import { formatDate } from "../../../app/utils/formatDate";
import ViewBtn from "../../../components/btns/viewBtn";
import { useNavigate } from "react-router";

type StoreApplicationCardProps = {
    application: StoreApplicationListItem;
};



export default function StoreApplicationCard({
    application,
}: StoreApplicationCardProps) {


    const navigate = useNavigate();


    return (
        <article className={classes.card}>

            <div className={classes.top}>

                <div>

                    <h3 className={classes.name}>
                        {application.name}
                    </h3>
                    <p className={classes.meta}>
                        {application.storeType}
                    </p>

                </div>

                <span className={`${classes.badge} ${classes[application.status]}`}>
                    {application.status}
                </span>

            </div>

            <div className={classes.details}>

                <p className={classes.detailItem}>
                    مقدم الطلب: {application.user.fullName}
                </p>

                <p className={classes.detailItem}>
                    الهاتف: {application.user.phone}
                </p>

                <p className={classes.detailItem}>
                    الإيميل: {application.user.email || "--"}
                </p>

                <p className={classes.detailItem}>
                    المدينة: {application.city.name}
                </p>

                <p className={classes.detailItem}>
                    تاريخ الإنشاء: {formatDate(application.createdAt)}
                </p>
                <p className={classes.detailItem}>
                    تاريخ الإرسال: {formatDate(application.submittedAt)}
                </p>
                <p className={classes.detailItem}>
                    تاريخ المراجعة: {formatDate(application.reviewedAt)}
                </p>

            </div>

            <ViewBtn
                title="عرض الطلب"
                onClick={() => navigate(`/store-applications/${application.id}`)} />

        </article>
    );
}