import type { StoreListItem } from "../types/stores.types";
import StoresTableRow from "./stores-table-row";
import AppTable from "../../../components/shared/table-card";
import DesktopOnlyCard from "../../../components/shared/desktop-only-card";

type StoresTableProps = {
    stores: StoreListItem[];
};

const StoresTable = ({ stores }: StoresTableProps) => {



    return (
        <DesktopOnlyCard>

            <AppTable
                headers={[
                    "المتجر",
                    "المالك",
                    "المدينة",
                    "الحالة",
                    "التوثيق",
                    "التواصل",
                    "تاريخ الإنشاء",
                    "الإجراء",
                ]}
                isEmpty={stores.length === 0}
                emptyTitle="لاتوجد نتائج"
                emptyDescription="لم يتم العثور على متاجر مطابقة للفلاتر الحالية.">
                {
                    stores.map((store) => (
                        <StoresTableRow key={store.id} store={store} />))
                }
            </AppTable>

        </DesktopOnlyCard>
    );
};

export default StoresTable;