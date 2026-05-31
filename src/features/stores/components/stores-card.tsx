import classes from "./stores-card.module.css";
import type { StoreListItem } from "../types/stores.types";
import { formatDate } from "../../../app/utils/formatDate";
import ViewBtn from "../../../components/btns/viewBtn";
import { useNavigate } from "react-router";

type StoresCardProps = {
    store: StoreListItem;
};




const StoresCard = ({ store }: StoresCardProps) => {

    const navigate = useNavigate();

    return (
        <article className={classes.card}>

            <div className={classes.top}>

                <div className={classes.storeInfo}>

                    <div>
                        <h3 className={classes.storeName}>{store.name}</h3>
                        <p className={classes.storeMeta}>
                            {store.storeType}
                        </p>
                    </div>

                </div>

                <span className={`${classes.badge} ${classes[store.status]}`}>
                    {store.status}
                </span>

            </div>

            <div className={classes.details}>
                <p className={classes.detailItem}>المالك: {store.user.fullName}</p>
                <p className={classes.detailItem}>المدينة: {store.city.name}</p>
                <p className={classes.detailItem}>الهاتف: {store.phone || "--"}</p>
                <p className={classes.detailItem}>الإيميل: {store.email || "--"}</p>
                <p className={classes.detailItem}>
                    التوثيق: {store.isVerified ? "موثق" : "غير موثق"}
                </p>
                <p className={classes.detailItem}>
                    تاريخ الإنشاء: {formatDate(store.createdAt)}
                </p>
            </div>

            <ViewBtn
                title="عرض المتجر"
                onClick={() => navigate(`/stores/${store.id}`)} />

        </article>
    );
};

export default StoresCard;