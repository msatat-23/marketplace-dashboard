import DetailsInfoCard from "../../../components/shared/details-info-card";
import { formatDate } from "../../../app/utils/formatDate";
import type { ListingDetails } from "../types/listing-details.types";

type ListingDetailsReviewCardProps = {
    listing: ListingDetails;
};

const ListingDetailsReviewCard = (
    {
        listing,
    }: ListingDetailsReviewCardProps) => {


    return (
        <DetailsInfoCard
            title="بيانات المراجعة"
            columns={2}
            items={[
                {
                    label: "تمت المراجعة بواسطة",
                    value: listing.reviewedByAdminId || "--",
                },
                {
                    label: "تاريخ المراجعة",
                    value: formatDate(listing.reviewedAt),
                },
                {
                    label: "تاريخ الموافقة",
                    value: formatDate(listing.approvedAt),
                },
                {
                    label: "سبب الرفض",
                    value: listing.rejectionReason || "--",
                },
                {
                    label: "ملاحظات الإدارة",
                    value: listing.adminNotes || "--",
                    fullWidth: true,
                },
            ]} />
    );
};

export default ListingDetailsReviewCard;