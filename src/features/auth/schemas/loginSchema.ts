import { z } from "zod";


const phoneErrorMessage = "الرجاء إدخال رقم الهاتف بشكل صحيح!";

export const syrianPhoneSchema = z
    .string({ error: phoneErrorMessage })
    .trim()
    .refine((value) => {
        const phone = value.replace(/\s+/g, "");

        return /^(09\d{8}|9\d{8}|\+9639\d{8}|9639\d{8}|\+96309\d{8}|96309\d{8})$/.test(phone);

    }, {
        error: phoneErrorMessage,
    });


const passwordErrorMessage = "الرجاء إدخال كلمة المرور بشكل صحيح!";

export const loginSchema = z.object({
    phone: syrianPhoneSchema,
    password: z
        .string({ error: passwordErrorMessage })
        .min(8, { error: passwordErrorMessage })
        .max(100, { error: passwordErrorMessage })

});

export type LoginFormValues = z.infer<typeof loginSchema>;



// .regex(
//     /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).+$/,
//     { error: passwordErrorMessage }
// ),