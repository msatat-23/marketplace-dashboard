import PageHeader from '../../../components/shared/page-header';

type ListingsPageHeaderProps = {
  totalListings: number;
  onRefresh: () => void;
};

const StoreListingsHeader = ({ totalListings, onRefresh }: ListingsPageHeaderProps) => {
  return <PageHeader page="store-listings" total={totalListings} onRefresh={onRefresh} />;
};
export default StoreListingsHeader;
