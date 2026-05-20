import classes from "./stores-card.module.css";
import type { StoreListItem } from "../types/stores.types";

type StoresCardProps = {
    store: StoreListItem;
};

const formatDate = (value: string) => {
    return new Intl.DateTimeFormat("ar-EG", {
        year: "numeric",
        month: "short",
        day: "numeric",
    }).format(new Date(value));
};

const getInitials = (name: string) => {
    const parts = name.trim().split(" ").filter(Boolean);

    if (parts.length === 0) return "S";
    if (parts.length === 1) return parts[0][0].toUpperCase();

    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
};

const StoresCard = ({ store }: StoresCardProps) => {
    return (
        <article className={classes.card}>
            <div className={classes.top}>
                <div className={classes.storeInfo}>
                    <div className={classes.storeAvatar}>
                        {store.logoUrl ? (
                            <img
                                src={store.logoUrl}
                                alt={store.name}
                                className={classes.storeAvatarImage}
                            />
                        ) : (
                            getInitials(store.name)
                        )}
                    </div>

                    <div>
                        <h3 className={classes.storeName}>{store.name}</h3>
                        <p className={classes.storeMeta}>
                            {store.storeType} • #{store.id.slice(0, 8)}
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

            <button type="button" className={classes.viewButton}>
                عرض المتجر
            </button>
        </article>
    );
};

export default StoresCard;