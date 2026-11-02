import classes from "./auth-form.module.css";
import { Link, useNavigate } from "react-router";
import { ROUTES } from "../../../app/constants/routesPaths";
import { passwordResetApi } from "../api/auth.api.ts";
import { usePasswordResetStore } from "../../../app/contexts/password-reset-context/usePasswordResetStore.tsx";
import { useForm } from "react-hook-form";
import type { ForgotPasswordValues } from "../../../app/types/authTypes.ts";
import "./auth.css";
import { handleBackendError } from "../../../app/utils/handleBackendError.ts";
import { useState } from "react";

const ForgotPasswordForm = () => {

    const [serverError, setServerError] = useState<string | null>(null);

    const { setPhone, setCurrentStep } = usePasswordResetStore();

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ForgotPasswordValues>({
        defaultValues: {
            phone: "",
        },
    });


    const onSubmit = async (data: ForgotPasswordValues) => {
        try {
            await passwordResetApi.forgotPassword(data);

            setPhone(data.phone);
            setCurrentStep("code");

            navigate(ROUTES.VERIFYCODE);
        } catch (error) {
            const message = handleBackendError(error);
            setServerError(message);
        }
    };

    return <div className={`${classes.formContainer} smallContainer`}>
        <h1 className={classes.h1}>
            أدخل رقم الهاتف
        </h1>
        <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
            <div className={classes.formInput}>
                <label className={classes.label}>رقم الهاتف</label>
                <div className={classes.inputWrapper}>
                    <input
                        className={classes.input}
                        type="text"
                        {...register("phone")}
                        placeholder="09xxxxxxxx" />
                </div>
                {
                    errors.phone &&
                    (<p className={classes.error}>{errors.phone.message}</p>)
                }
                <Link className={classes.link} to={ROUTES.LOGIN}>
                    العودة إلى تسجيل الدخول
                </Link>
                {
                    serverError &&
                    (<p className={classes.error}>{serverError}</p>)
                }
            </div>
            <button className={classes.btn} type="submit" disabled={isSubmitting}>
                {isSubmitting ? "جاري الإرسال..." : "تغيير كلمة المرور"}
            </button>
        </form>
    </div>
};
export default ForgotPasswordForm;