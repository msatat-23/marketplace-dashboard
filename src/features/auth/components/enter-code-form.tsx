import classes from "./auth-form.module.css";
import { Link, useNavigate } from "react-router";
import "./auth.css";
import { ROUTES } from "../../../app/constants/routesPaths";
import { usePasswordResetStore } from "../../../app/contexts/password-reset-context/usePasswordResetStore";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import type { VerifyResetPasswordValuesReactHookForm } from "../../../app/types/authTypes";
import { passwordResetApi } from "../api/auth.api";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import { zodResolver } from "@hookform/resolvers/zod";
import { verifyCodeFormSchema } from "../schemas/verifyCodeSchema";

const EnterCodeForm = () => {

    const navigate = useNavigate();

    const [serverError, setServerError] = useState<string | null>(null);

    const { phone, setResetToken, setCurrentStep } = usePasswordResetStore();


    useEffect(() => {
        if (!phone) {
            navigate(ROUTES.FORGOTPASSWORD, { replace: true });
        }
    }, [phone, navigate]);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<VerifyResetPasswordValuesReactHookForm>({
        resolver: zodResolver(verifyCodeFormSchema),
        defaultValues: {
            code: "",
        },
    });

    const onSubmit = async (data: VerifyResetPasswordValuesReactHookForm) => {
        if (!phone) return;

        try {
            const response = await passwordResetApi.verifyResetCode({
                phone,
                code: data.code,
            });

            setResetToken(response.data.resetToken);
            setCurrentStep("reset");

            navigate(ROUTES.RESETPASSWORD);
        } catch (error) {
            const message = handleBackendError(error);
            setServerError(message);
        }
    };

    return <div className={`${classes.formContainer} smallContainer`}>
        <h1 className={classes.h1}>
            {`تم إرسال كود تغيير كلمة المرور إلى الواتساب إلى الرقم ${phone}`}
        </h1>
        <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
            <div className={classes.formInput}>
                <label className={classes.label}>الكود</label>
                <div className={classes.inputWrapper}>
                    <input
                        className={classes.input}
                        type="text"
                        {...register("code")}
                        placeholder="xxxxxx" />
                </div>
                {
                    errors.code && (
                        <p className={classes.error}>{errors.code.message}</p>)
                }
                <Link className={classes.link} to={ROUTES.LOGIN}>العودة إلى تسجيل الدخول</Link>
                {
                    serverError &&
                    <p className={classes.error}>{serverError}</p>
                }
            </div>
            <button className={classes.btn} type="submit" disabled={isSubmitting}>
                {isSubmitting ? "جاري التحقق من الكود..." : "إرسال الكود"}
            </button>
        </form>
    </div>
};
export default EnterCodeForm;