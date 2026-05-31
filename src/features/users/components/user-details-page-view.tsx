import { useParams } from "react-router";
import SkeletonPage from "../../../components/ui/skeletons/skeleton-page";
import Error from "../../../components/error/error";
import PageViewCard from "../../../components/shared/page-view-card";
import UserDetailsHeader from "./user-details-header";
import UserDetailsOverviewCard from "./user-details-overview-card";
import UserDetailsVerificationCard from "./user-details-verification-card";
import UserDetailsActivityCard from "./user-details-activity-card";
import UserDetailsManagementCard from "./user-details-management-card";
import { useUserDetailsPage } from "../hooks/useUserDetailsPage";
import { useUserManagement } from "../hooks/useUserManagement";
import { getUserManagementPermissions } from "../utils/user-details.utils";
import type { CurrentAdminInfo } from "../types/user-details.types";
import { useBackNavigation } from "../../../app/hooks/useBackNavigation";
import { useAuthStore } from "../../../app/contexts/auth-context/useAuthStore";

export default function UserDetailsPageView() {
    const { id = "" } = useParams();

    const {
        user,
        loadingUser,
        error,
        refetchUser,
    } = useUserDetailsPage(id);

    const {
        loadingStatus,
        loadingRole,
        error: managementError,
        updateStatus,
        updateRole,
    } = useUserManagement({
        userId: id,
        onSuccess: refetchUser,
    });

    const backNavigation = useBackNavigation();

    const { user: userFromStore } = useAuthStore();

    const currentAdmin: CurrentAdminInfo | null =
        userFromStore ?
            {
                id: userFromStore.id,
                role: userFromStore.role
            } : null;


    if (!id) {
        return (
            <Error
                errorMessage="لم يتم تحديد المستخدم المطلوب."
                refetch={refetchUser} />
        );
    }


    if (loadingUser) {
        return <SkeletonPage />;
    }


    if (error || !user) {
        return (
            <Error
                errorMessage={error || "تعذر تحميل بيانات المستخدم."}
                refetch={refetchUser} />
        );
    }


    const permissions =
        getUserManagementPermissions(currentAdmin, user);


    return (
        <PageViewCard>

            <UserDetailsHeader
                fullName={user.fullName}
                role={user.role}
                city={user.city?.name}
                status={user.status}
                onRefresh={refetchUser}
                onBack={() => backNavigation("/users")} />

            <UserDetailsOverviewCard user={user} />

            <UserDetailsVerificationCard user={user} />

            <UserDetailsActivityCard user={user} />

            <UserDetailsManagementCard
                user={user}
                permissions={permissions}
                loadingStatus={loadingStatus}
                loadingRole={loadingRole}
                error={managementError}
                onUpdateStatus={updateStatus}
                onUpdateRole={updateRole} />

        </PageViewCard>
    );
}