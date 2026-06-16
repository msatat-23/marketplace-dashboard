import type { ListingListItem } from "../types/listings.types";
import ListingsCard from "./listings-card";
import MobileList from "../../../components/shared/mobile-list";
import MobileOnlyCard from "../../../components/shared/mobile-only-card";

type ListingsMobileListProps = {
    listings: ListingListItem[];
};

const ListingsMobileList = (
    {
        listings
    }: ListingsMobileListProps) => {



    return (
        <MobileOnlyCard>

            <MobileList
                isEmpty={listings.length === 0}
                emptyTitle="لاتوجد نتائج"
                emptyDescription="لم يتم العثور على إعلانات مطابقة للفلاتر الحالية.">
                {
                    listings.map((listing) => (
                        <ListingsCard
                            key={listing.id}
                            listing={listing} />))
                }
            </MobileList>

        </MobileOnlyCard>
    );
};

export default ListingsMobileList;