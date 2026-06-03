import type { AppOption } from "../../../app/types/filtersTypes";
import type { AdminRole } from "../types/add-admin.types";

export const adminRoleOptions: AppOption<AdminRole>[] = [
    {
        value: "ADMIN",
        label: "أدمن",
    },
    {
        value: "SUPERADMIN",
        label: "سوبر أدمن",
    },
];