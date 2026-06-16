import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { ListingDetails } from "../types/listing-details.types";

type ListingDetailsOverviewCardProps = {
    listing: ListingDetails;
};

const ListingDetailsOverviewCard = (
    {
        listing,
    }: ListingDetailsOverviewCardProps) => {


    return (
        <DetailsInfoCard
            title="البيانات الأساسية"
            columns={2}
            items={[
                {
                    label: "عنوان الإعلان",
                    value: listing.title,
                },
                {
                    label: "التصنيف",
                    value: listing.category.name,
                },
                {
                    label: "السعر",
                    value: `${listing.price} ${listing.currency}`,
                },
                {
                    label: "الحالة",
                    value: listing.status,
                },
                {
                    label: "نوع البائع",
                    value: listing.sellerType,
                },
                {
                    label: "الحالة الفنية",
                    value: listing.condition,
                },
                {
                    label: "الهاتف",
                    value: listing.phone
                        ? <span dir="ltr">{listing.phone}</span>
                        : "--",
                },
                {
                    label: "واتساب",
                    value: listing.whatsapp
                        ? <span dir="ltr">{listing.whatsapp}</span>
                        : "--",
                },
                {
                    label: "رابط الفيديو",
                    value: listing.video || "--",
                    fullWidth: true,
                },
                {
                    label: "الوصف",
                    value: listing.description,
                    fullWidth: true,
                },
            ]} />
    );
};

export default ListingDetailsOverviewCard;