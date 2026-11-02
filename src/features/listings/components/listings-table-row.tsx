import classes from "./listings-table-row.module.css";
import { useNavigate } from "react-router";
import { formatDate } from "../../../app/utils/formatDate";
import ViewBtn from "../../../components/btns/viewBtn";
import type { ListingListItem } from "../types/listings.types";
import {
    getListingStatusLabel,
    getSellerTypeLabel,
} from "../utils/listings.utils";


type ListingsTableRowProps = {
    listing: ListingListItem;
};

const ListingsTableRow = (
    {
        listing
    }: ListingsTableRowProps) => {

    const navigate = useNavigate();


    return (
        <tr>

            <td>
                <div className={classes.listingCell}>
                    <strong className={classes.title}>{listing.title}</strong>
                    <span className={classes.category}>{listing.category.name}</span>
                </div>
            </td>

            <td>{listing.user.fullName}</td>

            <td>{getSellerTypeLabel(listing.sellerType)}</td>

            <td>{listing.store?.name || "--"}</td>

            <td>
                <span className={`${classes.badge} ${classes[listing.status]}`}>
                    {getListingStatusLabel(listing.status)}
                </span>
            </td>

            <td>
                {listing.price} {listing.currency}
            </td>

            <td>{formatDate(listing.createdAt)}</td>

            <td>
                <ViewBtn
                    title="عرض الإعلان"
                    onClick={() => navigate(`/listings/${listing.id}`)} />
            </td>

        </tr>
    );
};

export default ListingsTableRow;