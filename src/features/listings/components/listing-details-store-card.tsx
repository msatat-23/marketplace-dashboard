import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { ListingDetails } from "../types/listing-details.types";

type ListingDetailsStoreCardProps = {
    listing: ListingDetails;
};

const ListingDetailsStoreCard = (
    {
        listing,
    }: ListingDetailsStoreCardProps) => {



    if (!listing.store) {
        return null;
    }

    return (
        <DetailsInfoCard
            title="بيانات المتجر"
            columns={2}
            items={[
                {
                    label: "اسم المتجر",
                    value: listing.store.name,
                },
                {
                    label: "حالة المتجر",
                    value: listing.store.status,
                },
                {
                    label: "تصنيف المتجر",
                    value: listing.storeCategory?.name || "--",
                },
                {
                    label: "معرّف المتجر",
                    value: <span dir="ltr">{listing.store.id}</span>,
                    fullWidth: true,
                },
            ]} />
    );
};

export default ListingDetailsStoreCard;