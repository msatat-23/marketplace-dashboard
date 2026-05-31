import type {
    CurrentAdminInfo,
    UserDetails,
    UserManagementPermissions,
} from "../types/user-details.types";

export const getUserManagementPermissions = (
    currentAdmin: CurrentAdminInfo | null,
    user: UserDetails
): UserManagementPermissions => {
    if (!currentAdmin) {
        return {
            canManageStatus: false,
            canManageRole: false,
            reason: "تعذر تحديد صلاحيات المدير الحالي.",
        };
    }

    if (currentAdmin.role === "SUPERADMIN" && currentAdmin.id === user.id) {
        return {
            canManageStatus: false,
            canManageRole: false,
            reason: "لا يمكن للـ Super Admin إدارة نفسه.",
        };
    }

    if (currentAdmin.role === "ADMIN") {
        if (user.role !== "USER") {
            return {
                canManageStatus: false,
                canManageRole: false,
                reason: "المدير العادي يمكنه إدارة المستخدمين فقط.",
            };
        }

        return {
            canManageStatus: true,
            canManageRole: false,
            reason: "المدير العادي لا يمكنه تغيير الدور.",
        };
    }

    if (currentAdmin.role === "SUPERADMIN") {
        return {
            canManageStatus: true,
            canManageRole: true,
        };
    }

    return {
        canManageStatus: false,
        canManageRole: false,
        reason: "لا توجد صلاحيات كافية.",
    };
};

