export type AdminRole = "ADMIN" | "SUPERADMIN";

export type AddAdminFormValues = {
    fullName: string;
    phone: string;
    password: string;
    role: AdminRole;
};

export type CreatedAdmin = {
    id: string;
    fullName: string;
    phone: string;
    role: AdminRole;
    phoneVerified: boolean;
    status: string;
    createdAt: string;
    updatedAt: string;
};