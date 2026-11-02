import UserListingsView from '@/features/listings/components/user-listings-view';

const UserDetailsListings = ({ userId }: { userId: string }) => {
  return <UserListingsView userId={userId} />;
};

export default UserDetailsListings;
