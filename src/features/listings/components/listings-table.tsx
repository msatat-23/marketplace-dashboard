import type { ListingListItem } from "../types/listings.types";
import ListingsTableRow from "./listings-table-row";
import EmptyState from "../../../components/shared/empty-state";
import AppTable from "../../../components/shared/table-card";
import DesktopOnlyCard from "../../../components/shared/desktop-only-card";

type ListingsTableProps = {
    listings: ListingListItem[];
};

const ListingsTable = (
    {
        listings
    }: ListingsTableProps) => {


    if (listings.length === 0) {
        return (
            <EmptyState
                title="لاتوجد نتائج"
                description="لم يتم العثور على إعلانات مطابقة للفلاتر الحالية." />
        );
    }

    return (
        <DesktopOnlyCard>

            <AppTable
                headers={[
                    "الإعلان",
                    "المعلن",
                    "النوع",
                    "المتجر",
                    "الحالة",
                    "السعر",
                    "تاريخ الإنشاء",
                    "الإجراءات",
                ]}
                isEmpty={listings.length === 0}
                emptyTitle="لاتوجد نتائج"
                emptyDescription="لم يتم العثور على إعلانات مطابقة للفلاتر الحالية.">
                {
                    listings.map((listing) => (
                        <ListingsTableRow
                            key={listing.id}
                            listing={listing}
                        />))
                }
            </AppTable>

        </DesktopOnlyCard>
    );
};

export default ListingsTable;