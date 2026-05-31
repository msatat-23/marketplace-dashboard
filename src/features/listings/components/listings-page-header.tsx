import PageHeader from "../../../components/shared/page-header";

type ListingsPageHeaderProps = {
    totalListings: number;
    onRefresh: () => void;
};

const ListingsPageHeader = (
    {
        totalListings,
        onRefresh,
    }: ListingsPageHeaderProps) => {


    return (
        <PageHeader
            page="listings"
            total={totalListings}
            onRefresh={onRefresh} />
    );
};
export default ListingsPageHeader;