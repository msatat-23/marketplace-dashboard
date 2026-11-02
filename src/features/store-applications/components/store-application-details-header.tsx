import DetailsPageHeader from "../../../components/shared/details-page-header";
import type { StoreApplicationDetailsStatus } from "../types/store-application-details.types";

type StoreApplicationDetailsHeaderProps = {
    name: string;
    storeType: string;
    city: string | undefined;
    status: StoreApplicationDetailsStatus;
    onBack: () => void;
    onRefresh: () => void;
};

const StoreApplicationDetailsHeader = (
    {
        name,
        storeType,
        city,
        status,
        onBack,
        onRefresh,
    }: StoreApplicationDetailsHeaderProps) => {


    return (
        <DetailsPageHeader
            title={name}
            subtitle="عرض تفاصيل طلب المتجر ومراجعته واتخاذ الإجراءات المناسبة"
            badges={[
                { label: "نوع المتجر", value: storeType },
                { label: "الحالة", value: status },
                ...(city ? [{ label: "المدينة", value: city }] : []),
            ]}
            onBack={onBack}
            onRefresh={onRefresh} />
    );
};

export default StoreApplicationDetailsHeader;