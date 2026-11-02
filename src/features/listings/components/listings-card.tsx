import classes from "./listings-card.module.css";
import type { ListingListItem } from "../types/listings.types";
import { formatDate } from "../../../app/utils/formatDate";
import ViewBtn from "../../../components/btns/viewBtn";
import { useNavigate } from "react-router";
import {
    getListingStatusLabel,
    getSellerTypeLabel,
} from "../utils/listings.utils";

type ListingsCardProps = {
    listing: ListingListItem;
};

const ListingsCard = (
    {
        listing
    }: ListingsCardProps) => {


    const navigate = useNavigate();

    const storeName = listing.store ? listing.store.name : "--";

    return (
        <article className={classes.card}>

            <div className={classes.top}>

                <div className={classes.listingInfo}>
                    <h3 className={classes.title}>
                        {listing.title}
                    </h3>

                    <p className={classes.category}>
                        {listing.category.name}
                    </p>
                </div>

                <span className={`${classes.badge} ${classes[listing.status]}`}>
                    {getListingStatusLabel(listing.status)}
                </span>

            </div>

            <div className={classes.details}>

                <p className={classes.detailItem}>
                    المعلن: {listing.user.fullName}
                </p>

                <p className={classes.detailItem}>
                    النوع: {getSellerTypeLabel(listing.sellerType)}
                </p>

                <p className={classes.detailItem}>
                    المتجر: {storeName}
                </p>

                <p className={classes.detailItem}>
                    السعر: {listing.price} {listing.currency}
                </p>

                <p className={classes.detailItem}>
                    تاريخ الإنشاء: {formatDate(listing.createdAt)}
                </p>

            </div>

            <ViewBtn
                title="عرض الإعلان"
                onClick={() => navigate(`/listings/${listing.id}`)} />
        </article>
    );
};

export default ListingsCard;