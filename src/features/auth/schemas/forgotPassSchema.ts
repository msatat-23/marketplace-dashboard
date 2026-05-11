import { z } from "zod";
import { syrianPhoneSchema } from "./loginSchema";




export const forgotPasswordSchema = z.object({
    phone: syrianPhoneSchema,
});
