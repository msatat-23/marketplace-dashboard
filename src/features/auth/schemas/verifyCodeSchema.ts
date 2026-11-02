import { z } from "zod";

export const verifyCodeFormSchema = z.object({
    code: z
        .string()
        .trim()
        .length(6, "الكود يتكون من 6 أرقام."),
});

export type VerifyCodeFormValues = z.infer<typeof verifyCodeFormSchema>;