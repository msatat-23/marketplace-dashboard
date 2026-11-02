import type { UserRole, UserStatus } from "./users.types";

export type UserDetails = {
    id: string;
    fullName: string;
    phone: string;
    email: string | null;
    avatarUrl: string | null;
    city: {
        id: string;
        name: string;
    } | null;
    status: UserStatus;
    role: UserRole;
    phoneVerified: boolean;
    emailVerified: boolean;
    createdAt: string;
    lastLoginAt: string | null;
};

export type UpdateUserStatusPayload = {
    status: UserStatus;
};

export type UpdateUserRolePayload = {
    role: UserRole;
};

export type CurrentAdminInfo = {
    id: string;
    role: "ADMIN" | "SUPERADMIN" | "USER";
};

export type UserManagementPermissions = {
    canManageStatus: boolean;
    canManageRole: boolean;
    reason?: string;
};