import SummaryCards from "../../../components/shared/summary-cards";
import type { ListingsSummary } from "../types/listings.types";


type ListingsSummaryCardsProps = {
    summary: ListingsSummary;
};



const ListingsSummaryCards = (
    {
        summary,
    }: ListingsSummaryCardsProps) => {



    const items = [
        {
            title: "إجمالي الإعلانات",
            value: summary.totalListings,
        },
        {
            title: "الإعلانات المعلقة",
            value: summary.pendingListings,
        },
        {
            title: "الإعلانات المنشورة",
            value: summary.publishedListings,
        },
        {
            title: "الإعلانات المرفوضة",
            value: summary.rejectedListings,
        },
        {
            title: "إعلانات المستخدمين",
            value: summary.userListings,
        },
        {
            title: "إعلانات المتاجر",
            value: summary.storeListings,
        },
    ];


    return <SummaryCards items={items} />;
};

export default ListingsSummaryCards;