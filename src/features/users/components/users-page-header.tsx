import PageHeader from "../../../components/shared/page-header";

type UsersPageHeaderProps = {
    totalUsers: number;
    onRefresh: () => void;
};

export default function UsersPageHeader(
    {
        totalUsers,
        onRefresh,
    }: UsersPageHeaderProps) {


    return (
        <PageHeader
            page="users"
            total={totalUsers}
            onRefresh={onRefresh} />
    );
};