import { useParams } from "react-router";
import SkeletonPage from "../../../components/ui/skeletons/skeleton-page";
import Error from "../../../components/error/error";
import PageViewCard from "../../../components/shared/page-view-card";
import { useBackNavigation } from "../../../app/hooks/useBackNavigation";
import StoreApplicationDetailsHeader from "./store-application-details-header";
import StoreApplicationDetailsOverviewCard from "./store-application-details-overview-card";
import StoreApplicationDetailsOwnerCard from "./store-application-details-owner-card";
import StoreApplicationDetailsReviewCard from "./store-application-details-review-card";
import StoreApplicationDetailsMediaCard from "./store-application-details-media-card";
import StoreApplicationDetailsActivityCard from "./store-application-details-activity-card";
import StoreApplicationDetailsManagementCard from "./store-application-details-management-card";
import { useStoreApplicationDetailsPage } from "../hooks/useStoreApplicationDetailsPage";
import { useStoreApplicationManagement } from "../hooks/useStoreApplicationManagement";

export default function StoreApplicationDetailsPageView() {
    const { id = "" } = useParams();
    const backNavigation = useBackNavigation();

    const {
        application,
        loadingApplication,
        error,
        refetchApplication,
    } = useStoreApplicationDetailsPage(id);

    const {
        loadingApprove,
        loadingReject,
        loadingRequestChanges,
        error: managementError,
        approveApplication,
        rejectApplication,
        requestChangesApplication,
    } = useStoreApplicationManagement({
        applicationId: id,
        onSuccess: refetchApplication,
    });

    if (!id) {
        return (
            <Error
                errorMessage="لم يتم تحديد طلب المتجر المطلوب."
                refetch={refetchApplication}
            />
        );
    }

    if (loadingApplication) {
        return <SkeletonPage />;
    }

    if (error || !application) {
        return (
            <Error
                errorMessage={error || "تعذر تحميل بيانات طلب المتجر."}
                refetch={refetchApplication}
            />
        );
    }

    return (
        <PageViewCard>
            <StoreApplicationDetailsHeader
                name={application.name}
                storeType={application.storeType}
                city={application.city?.name}
                status={application.status}
                onRefresh={refetchApplication}
                onBack={() => backNavigation("/store-applications")}
            />

            <StoreApplicationDetailsOverviewCard application={application} />

            <StoreApplicationDetailsOwnerCard application={application} />

            <StoreApplicationDetailsReviewCard application={application} />

            <StoreApplicationDetailsMediaCard application={application} />

            <StoreApplicationDetailsActivityCard application={application} />

            <StoreApplicationDetailsManagementCard
                application={application}
                loadingApprove={loadingApprove}
                loadingReject={loadingReject}
                loadingRequestChanges={loadingRequestChanges}
                error={managementError}
                onApprove={approveApplication}
                onReject={rejectApplication}
                onRequestChanges={requestChangesApplication}
            />
        </PageViewCard>
    );
}