import type { StoreListItem } from "../types/stores.types";
import StoresCard from "./stores-card";
import MobileList from "../../../components/shared/mobile-list";
import MobileOnlyCard from "../../../components/shared/mobile-only-card";

type StoresMobileListProps = {
    stores: StoreListItem[];
};

const StoresMobileList = (
    {
        stores,
    }: StoresMobileListProps) => {




    return (
        <MobileOnlyCard>

            <MobileList isEmpty={stores.length === 0}>
                {
                    stores.map((store) => (
                        <StoresCard key={store.id} store={store} />))
                }
            </MobileList>

        </MobileOnlyCard>
    );
};

export default StoresMobileList;