import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { StoreDetails } from "../types/store-details.types";

type StoreDetailsOverviewCardProps = {
    store: StoreDetails;
};

const StoreDetailsOverviewCard = (
    {
        store,
    }: StoreDetailsOverviewCardProps) => {


    return (
        <DetailsInfoCard
            title="البيانات الأساسية"
            columns={2}
            items={[
                {
                    label: "اسم المتجر",
                    value: store.name,
                },
                {
                    label: "نوع المتجر",
                    value: store.storeType,
                },
                {
                    label: "المدينة",
                    value: store.city?.name || "--",
                },
                {
                    label: "الحالة الحالية",
                    value: store.status,
                },
                {
                    label: "حالة التوثيق",
                    value: store.isVerified
                        ? "موثق"
                        : "غير موثق",
                },
                {
                    label: "العنوان",
                    value: store.address || "--",
                },
                {
                    label: "الوصف",
                    value: store.description || "--",
                    fullWidth: true,
                },
            ]} />
    );
};

export default StoreDetailsOverviewCard;