import { z } from "zod";

export const resetPasswordFormSchema = z.object({
    newPassword: z
        .string()
        .min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل")
        .max(100),
    confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "كلمتا المرور غير متطابقتين",
});

export type ResetPasswordFormValues = z.infer<typeof resetPasswordFormSchema>;