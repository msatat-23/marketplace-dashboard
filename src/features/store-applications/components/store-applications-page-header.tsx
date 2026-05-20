import PageHeader from "../../../components/shared/page-header";

type StoreApplicationsPageHeaderProps = {
    totalApplications: number;
    onRefresh: () => void;
};

export default function StoreApplicationsPageHeader(
    {
        totalApplications,
        onRefresh,
    }: StoreApplicationsPageHeaderProps) {

    return (
        <PageHeader
            page="store-applications"
            total={totalApplications}
            onRefresh={onRefresh} />
    );
}