import PageHeader from "../../../components/shared/page-header";


type StoresPageHeaderProps = {
    totalStores: number;
    onRefresh: () => void;
};

const StoresPageHeader = ({
    totalStores,
    onRefresh,
}: StoresPageHeaderProps) => {


    return (
        <PageHeader
            page="stores"
            total={totalStores}
            onRefresh={onRefresh} />
    );
};

export default StoresPageHeader;