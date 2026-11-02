import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { StoreDetails } from "../types/store-details.types";

type StoreDetailsStatsCardProps = {
    store: StoreDetails;
};

const StoreDetailsStatsCard = (
    {
        store,
    }: StoreDetailsStatsCardProps) => {


    return (
        <DetailsInfoCard
            title="الإحصائيات"
            columns={3}
            items={[
                {
                    label: "عدد الإعلانات",
                    value: store._count.listings,
                },
                {
                    label: "عدد المتابعين",
                    value: store._count.follows,
                },
                {
                    label: "عدد تصنيفات المتجر",
                    value: store._count.storeCategories,
                },
            ]} />
    );
};

export default StoreDetailsStatsCard;