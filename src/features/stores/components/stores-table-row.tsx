import classes from "./stores-table-row.module.css";
import type { StoreListItem } from "../types/stores.types";
import { formatDate } from "../../../app/utils/formatDate";
import ViewBtn from "../../../components/btns/viewBtn";
import { useNavigate } from "react-router";



type StoresTableRowProps = {
    store: StoreListItem;
};




const StoresTableRow = ({ store }: StoresTableRowProps) => {

    const navigate = useNavigate();

    return (
        <tr>
            <td>

                <div className={classes.storeCell}>

                    <div className={classes.storeInfo}>
                        <p className={classes.storeName}>
                            {store.name}
                        </p>
                        <span className={classes.metaText}>
                            {store.storeType}
                        </span>
                    </div>

                </div>

            </td>

            <td>

                <div className={classes.ownerInfo}>

                    <p className={classes.ownerName}>
                        {store.user.fullName}
                    </p>
                    <span className={classes.ownerMeta} dir="ltr">
                        {store.user.phone}
                    </span>
                    <span className={classes.ownerMeta}>
                        {store.user.email || "--"}
                    </span>

                </div>

            </td>

            <td>
                {store.city.name}
            </td>

            <td>
                <span className={`${classes.badge} ${classes[store.status]}`}>
                    {store.status}
                </span>
            </td>

            <td>
                <span
                    className={`${classes.badge} ${store.isVerified ? classes.verifiedBadge : classes.unverifiedBadge}`}>
                    {store.isVerified ? "موثق" : "غير موثق"}
                </span>
            </td>

            <td>

                <div className={classes.contactInfo}>

                    <span className={classes.contactItem}>
                        هاتف: {store.phone || "--"}
                    </span>
                    <span className={classes.contactItem}>
                        إيميل: {store.email || "--"}
                    </span>

                </div>

            </td>

            <td>{formatDate(store.createdAt)}</td>

            <td>
                <ViewBtn
                    title="عرض"
                    onClick={() => navigate(`/stores/${store.id}`)} />
            </td>
        </tr>
    );
};

export default StoresTableRow;