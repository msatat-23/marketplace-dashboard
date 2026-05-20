import classes from "./stores-table.module.css";
import type { StoreListItem } from "../types/stores.types";
import StoresTableRow from "./stores-table-row";
import EmptyState from "../../../components/shared/empty-state";

type StoresTableProps = {
    stores: StoreListItem[];
};

const StoresTable = ({ stores }: StoresTableProps) => {


    if (stores.length === 0) {
        return <EmptyState
            title="لاتوجد نتائج"
            description="لم يتم العثور على متاجر مطابقة للفلاتر الحالية." />
    }

    return (
        <div className={classes.tableWrapper}>
            
            <table className={classes.table}>
                <thead>
                    <tr>
                        <th>المتجر</th>
                        <th>المالك</th>
                        <th>المدينة</th>
                        <th>الحالة</th>
                        <th>التوثيق</th>
                        <th>التواصل</th>
                        <th>تاريخ الإنشاء</th>
                        <th>الإجراء</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        stores.map((store) => (
                            <StoresTableRow key={store.id} store={store} />))
                    }
                </tbody>
            </table>
        </div>
    );
};

export default StoresTable;