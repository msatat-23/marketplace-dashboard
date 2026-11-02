
export type Gender = "MALE" | "FEMALE";

export type UserRole = "USER" | "ADMIN" | "SUPERADMIN";

export type UserStatus = "ACTIVE" | "SUSPENDED" | "PENDING";



export type ReturnedUserAfterLoginType = {
    id: string;
    phone: string;
    fullName: string;
    email: string | null;
    cityId: string | null;
    gender: Gender | null;
    birthDate: Date | null;
    avatarUrl: string | null;
    status: UserStatus;
    phoneVerified: boolean;
    emailVerified: boolean;
    lastLoginAt: Date | null;
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
};

export interface AppErrorResponse {
    success: boolean;
    message: string;
    statusCode: number;
}

export type BackendError = AppErrorResponse | string;

export type LoginParams = {
    token: string;
    refreshToken: string;
    user: ReturnedUserAfterLoginType
};

export type LoginApiResponse = {
    success: boolean;
    message: string;
    data: {
        user: ReturnedUserAfterLoginType;
        accessToken: string;
        refreshToken: string;
    };
};

export type LogoutFormValues = {
    refreshToken: string;
};

export type LogoutApiResponse = {
    message: string
};

export type ForgotPasswordValues = {
    phone: string;
};

export type VerifyResetPasswordValuesReactHookForm = {
    code: string;
};

export type VerifyResetPasswordValues = {
    phone: string;
    code: string;
};

export type ResetPasswordValues = {
    phone: string;
    resetToken: string;
    newPassword: string;
};

export type ForgotPasswordApiResponse = {
    success: boolean;
    data: {
        message: string;
    }
};

export type VerifyResetCodeApiResponse = {
    success: boolean;
    data: {
        message: string;
        resetToken: string;
    }
};

export type ResetPasswordResponse = {
    success: boolean;
    data: {
        message: string;
    }
};

