import PageHeader from '../../../components/shared/page-header';

type ListingsPageHeaderProps = {
  totalListings: number;
  onRefresh: () => void;
};

const UserListingsHeader = ({ totalListings, onRefresh }: ListingsPageHeaderProps) => {
  return <PageHeader page="user-listings" total={totalListings} onRefresh={onRefresh} />;
};
export default UserListingsHeader;
