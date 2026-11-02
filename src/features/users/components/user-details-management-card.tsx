import classes from "./user-details-management-card.module.css";
import FieldWrapper from "../../../components/shared/field-wrapper";
import AppSelect from "../../../components/shared/app-select";
import AppInputError from "../../../components/shared/app-input-error";
import DetailsSectionCard from "../../../components/shared/details-section-card";
import type { UserRole, UserStatus } from "../types/users.types";
import type {
    UserDetails,
    UserManagementPermissions,
} from "../types/user-details.types";
import {
    userRoleOptions,
    userStatusOptions,
} from "../constants/users-select-options";


type UserDetailsManagementCardProps = {
    user: UserDetails;
    permissions: UserManagementPermissions;
    loadingStatus: boolean;
    loadingRole: boolean;
    error: string | null;
    onUpdateStatus: (status: UserStatus) => Promise<void>;
    onUpdateRole: (role: UserRole) => Promise<void>;
};


const UserDetailsManagementCard = (
    {
        user,
        permissions,
        loadingStatus,
        loadingRole,
        error,
        onUpdateStatus,
        onUpdateRole,
    }: UserDetailsManagementCardProps) => {


    const statusOptions = userStatusOptions.filter(
        (item) => item.value !== "ALL"
    ) as { value: UserStatus; label: string }[];

    const roleOptions = userRoleOptions.filter(
        (item) => item.value !== "ALL"
    ) as { value: UserRole; label: string }[];



    return (
        <DetailsSectionCard title="إجراءات الإدارة">

            <div className={classes.grid}>

                <FieldWrapper label="تغيير الحالة">
                    <AppSelect<UserStatus>
                        value={user.status}
                        options={statusOptions}
                        onChange={(value) => void onUpdateStatus(value)}
                        isDisabled={!permissions.canManageStatus || loadingStatus}
                    />
                </FieldWrapper>

                <FieldWrapper label="تغيير الدور">
                    <AppSelect<UserRole>
                        value={user.role}
                        options={roleOptions}
                        onChange={(value) => void onUpdateRole(value)}
                        isDisabled={!permissions.canManageRole || loadingRole}
                    />
                </FieldWrapper>

            </div>

            {
                permissions.reason ? (
                    <AppInputError error={permissions.reason} />
                ) : null
            }

            {
                error ? <AppInputError error={error} /> : null
            }

        </DetailsSectionCard>
    );
};
export default UserDetailsManagementCard;