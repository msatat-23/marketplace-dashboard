
import DetailsPageHeader from "../../../components/shared/details-page-header";
import type { ListingStatus, SellerType } from "../types/listings.types";
import {
    getListingStatusLabel,
    getSellerTypeLabel,
} from "../utils/listings.utils";


type ListingDetailsHeaderProps = {
    title: string;
    sellerType: SellerType;
    status: ListingStatus;
    categoryName: string;
    onBack: () => void;
    onRefresh: () => void;
};


const ListingDetailsHeader = (
    {
        title,
        sellerType,
        status,
        categoryName,
        onBack,
        onRefresh,
    }: ListingDetailsHeaderProps) => {


    return (
        <DetailsPageHeader
            title={title}
            subtitle="عرض تفاصيل الإعلان ومراجعته واتخاذ الإجراءات المناسبة"
            badges={[
                { label: "النوع", value: getSellerTypeLabel(sellerType) },
                { label: "الحالة", value: getListingStatusLabel(status) },
                { label: "التصنيف", value: categoryName },
            ]}
            onBack={onBack}
            onRefresh={onRefresh} />
    );
};

export default ListingDetailsHeader;