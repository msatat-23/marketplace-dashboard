import DetailsPageHeader from "../../../components/shared/details-page-header";
import type { StoreStatus } from "../types/stores.types";

type StoreDetailsHeaderProps = {
    name: string;
    storeType: string;
    city: string | undefined;
    status: StoreStatus;
    isVerified: boolean;
    onBack: () => void;
    onRefresh: () => void;
};

const StoreDetailsHeader = (
    {
        name,
        storeType,
        city,
        status,
        isVerified,
        onBack,
        onRefresh,
    }: StoreDetailsHeaderProps) => {


    return (
        <DetailsPageHeader
            title={name}
            subtitle="عرض تفاصيل المتجر وإدارة حالته وتوثيقه داخل المنصة"
            badges={[
                { label: "نوع المتجر", value: storeType },
                { label: "الحالة", value: status },
                {
                    label: "التوثيق",
                    value: isVerified
                        ? "موثق"
                        : "غير موثق"
                },
                ...(city
                    ? [{ label: "المدينة", value: city }]
                    : []),
            ]}
            onBack={onBack}
            onRefresh={onRefresh} />
    );
};

export default StoreDetailsHeader;