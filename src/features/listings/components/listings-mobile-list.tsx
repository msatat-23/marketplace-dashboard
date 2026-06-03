import type { ListingListItem } from "../types/listings.types";
import ListingsCard from "./listings-card";
import EmptyState from "../../../components/shared/empty-state";
import MobileList from "../../../components/shared/mobile-list";
import MobileOnlyCard from "../../../components/shared/mobile-only-card";

type ListingsMobileListProps = {
    listings: ListingListItem[];
};

const ListingsMobileList = (
    {
        listings
    }: ListingsMobileListProps) => {
    if (listings.length === 0) {
        return (
            <EmptyState
                title="لاتوجد نتائج"
                description="لم يتم العثور على إعلانات مطابقة للفلاتر الحالية." />
        );
    }

    return (
        <MobileOnlyCard>

            <MobileList>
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