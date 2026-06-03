import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { ListingDetails } from "../types/listing-details.types";

type ListingDetailsOwnerCardProps = {
    listing: ListingDetails;
};

const ListingDetailsOwnerCard = (
    {
        listing,
    }: ListingDetailsOwnerCardProps) => {


    return (
        <DetailsInfoCard
            title="بيانات المعلن"
            columns={2}
            items={[
                {
                    label: "الاسم الكامل",
                    value: listing.user.fullName,
                },
                {
                    label: "رقم الهاتف",
                    value: listing.user.phone,
                },
                {
                    label: "البريد الإلكتروني",
                    value: listing.user.email || "--",
                },
                {
                    label: "معرّف المستخدم",
                    value: <span dir="ltr">{listing.user.id}</span>,
                    fullWidth: true,
                },
            ]} />
    );
};

export default ListingDetailsOwnerCard;