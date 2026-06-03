import { formatDate } from "../../../app/utils/formatDate";
import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { ListingDetails } from "../types/listing-details.types";

type ListingDetailsActivityCardProps = {
    listing: ListingDetails;
};

const ListingDetailsActivityCard = (
    {
        listing,
    }: ListingDetailsActivityCardProps) => {


    return (
        <DetailsInfoCard
            title="النشاط"
            columns={2}
            items={[
                {
                    label: "تاريخ الإنشاء",
                    value: formatDate(listing.createdAt),
                },
                {
                    label: "آخر تحديث",
                    value: formatDate(listing.updatedAt),
                },
                {
                    label: "تاريخ النشر",
                    value: formatDate(listing.publishedAt),
                },
                {
                    label: "تاريخ الموافقة",
                    value: formatDate(listing.approvedAt),
                },
            ]} />
    );
};

export default ListingDetailsActivityCard;