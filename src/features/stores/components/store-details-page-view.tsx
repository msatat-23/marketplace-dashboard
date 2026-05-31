import { useParams } from "react-router";
import SkeletonPage from "../../../components/ui/skeletons/skeleton-page";
import Error from "../../../components/error/error";
import PageViewCard from "../../../components/shared/page-view-card";
import { useBackNavigation } from "../../../app/hooks/useBackNavigation";
import StoreDetailsHeader from "./store-details-header";
import StoreDetailsOverviewCard from "./store-details-overview-card";
import StoreDetailsOwnerCard from "./store-details-owner-card";
import StoreDetailsContactCard from "./store-details-contact-card";
import StoreDetailsMediaCard from "./store-details-media-card";
import StoreDetailsActivityCard from "./store-details-activity-card";
import StoreDetailsStatsCard from "./store-details-stats-card";
import StoreDetailsManagementCard from "./store-details-management-card";
import { useStoreDetailsPage } from "../hooks/useStoreDetailsPage";
import { useStoreManagement } from "../hooks/useStoreManagement";


export default function StoreDetailsPageView() {


    const { id = "" } = useParams();
    const backNavigation = useBackNavigation();

    const {
        store,
        loadingStore,
        error,
        refetchStore,
    } = useStoreDetailsPage(id);

    const {
        loadingStatus,
        loadingVerification,
        error: managementError,
        updateStatus,
        updateVerification,
    } = useStoreManagement({
        storeId: id,
        onSuccess: refetchStore,
    });


    if (!id) {
        return (
            <Error
                errorMessage="لم يتم تحديد المتجر المطلوب."
                refetch={refetchStore} />
        );
    }

    if (loadingStore) {
        return <SkeletonPage />;
    }

    if (error || !store) {
        return (
            <Error
                errorMessage={error || "تعذر تحميل بيانات المتجر."}
                refetch={refetchStore} />
        );
    }

    return (
        <PageViewCard>

            <StoreDetailsHeader
                name={store.name}
                storeType={store.storeType}
                city={store.city?.name}
                status={store.status}
                isVerified={store.isVerified}
                onRefresh={refetchStore}
                onBack={() => backNavigation("/stores")} />

            <StoreDetailsOverviewCard store={store} />

            <StoreDetailsOwnerCard store={store} />

            <StoreDetailsContactCard store={store} />

            <StoreDetailsMediaCard store={store} />

            <StoreDetailsActivityCard store={store} />

            <StoreDetailsStatsCard store={store} />

            <StoreDetailsManagementCard
                store={store}
                loadingStatus={loadingStatus}
                loadingVerification={loadingVerification}
                error={managementError}
                onUpdateStatus={updateStatus}
                onUpdateVerification={updateVerification} />

        </PageViewCard>
    );
};