import type { StoreListItem } from "../types/stores.types";
import StoresCard from "./stores-card";
import EmptyState from "../../../components/shared/empty-state";
import MobileList from "../../../components/shared/mobile-list";
import MobileOnlyCard from "../../../components/shared/mobile-only-card";

type StoresMobileListProps = {
    stores: StoreListItem[];
};

const StoresMobileList = ({ stores }: StoresMobileListProps) => {


    if (stores.length === 0) {
        return <EmptyState
            title="لاتوجد نتائج"
            description="لم يتم العثور على متاجر مطابقة للفلاتر الحالية." />
    }


    return (
        <MobileOnlyCard>

            <MobileList>
                {
                    stores.map((store) => (
                        <StoresCard key={store.id} store={store} />))
                }
            </MobileList>

        </MobileOnlyCard>
    );
};

export default StoresMobileList;