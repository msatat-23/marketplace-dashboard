import { useParams } from "react-router";
import SkeletonPage from "../../../components/ui/skeletons/skeleton-page";
import Error from "../../../components/error/error";
import PageViewCard from "../../../components/shared/page-view-card";
import { useBackNavigation } from "../../../app/hooks/useBackNavigation";
import ListingDetailsHeader from "./listing-details-header";
import ListingDetailsOverviewCard from "./listing-details-overview-card";
import ListingDetailsOwnerCard from "./listing-details-owner-card";
import ListingDetailsStoreCard from "./listing-details-store-card";
import ListingDetailsReviewCard from "./listing-details-review-card";
import ListingDetailsActivityCard from "./listing-details-activity-card";
import ListingDetailsMediaCard from "./listing-details-media-card";
import ListingDetailsAttributesCard from "./listing-details-attributes-card";
import ListingDetailsManagementCard from "./listing-details-management-card";
import { useListingDetailsPage } from "../hooks/useListingDetailsPage";
import { useListingManagement } from "../hooks/useListingManagement";

const ListingDetailsPageView = () => {
    const { id = "" } = useParams();
    const backNavigation = useBackNavigation();

    const {
        listing,
        loadingListing,
        error,
        refetchListing,
    } = useListingDetailsPage(id);

    const {
        loadingApprove,
        loadingReject,
        error: managementError,
        approveListing,
        rejectListing,
    } = useListingManagement({
        listingId: id,
        onSuccess: refetchListing,
    });

    if (!id) {
        return (
            <Error
                errorMessage="لم يتم تحديد الإعلان المطلوب."
                refetch={refetchListing}
            />
        );
    }

    if (loadingListing) {
        return <SkeletonPage />;
    }

    if (error || !listing) {
        return (
            <Error
                errorMessage={error || "تعذر تحميل بيانات الإعلان."}
                refetch={refetchListing}
            />
        );
    }

    return (
        <PageViewCard>
            <ListingDetailsHeader
                title={listing.title}
                sellerType={listing.sellerType}
                status={listing.status}
                categoryName={listing.category.name}
                onRefresh={() => void refetchListing()}
                onBack={() => backNavigation("/listings")}
            />

            <ListingDetailsOverviewCard listing={listing} />

            <ListingDetailsOwnerCard listing={listing} />

            <ListingDetailsStoreCard listing={listing} />

            <ListingDetailsReviewCard listing={listing} />

            <ListingDetailsActivityCard listing={listing} />

            <ListingDetailsMediaCard listing={listing} />

            <ListingDetailsAttributesCard listing={listing} />

            <ListingDetailsManagementCard
                listing={listing}
                loadingApprove={loadingApprove}
                loadingReject={loadingReject}
                error={managementError}
                onApprove={approveListing}
                onReject={rejectListing}
            />
        </PageViewCard>
    );
};

export default ListingDetailsPageView;