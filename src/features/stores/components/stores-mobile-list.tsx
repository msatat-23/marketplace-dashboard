import classes from "./stores-mobile-list.module.css";
import type { StoreListItem } from "../types/stores.types";
import StoresCard from "./stores-card";
import EmptyState from "../../../components/shared/empty-state";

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
        <section className={classes.list}>
            {
                stores.map((store) => (
                    <StoresCard key={store.id} store={store} />))
            }
        </section>
    );
};

export default StoresMobileList;