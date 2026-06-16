import { formatDate } from "../../../app/utils/formatDate";
import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { StoreDetails } from "../types/store-details.types";

type StoreDetailsActivityCardProps = {
    store: StoreDetails;
};

const StoreDetailsActivityCard = (
    {
        store,
    }: StoreDetailsActivityCardProps) => {


    return (
        <DetailsInfoCard
            title="النشاط"
            columns={2}
            items={[
                {
                    label: "تاريخ إنشاء المتجر",
                    value: formatDate(store.createdAt),
                },
                {
                    label: "آخر تحديث",
                    value: formatDate(store.updatedAt),
                },
            ]} />
    );
};

export default StoreDetailsActivityCard;