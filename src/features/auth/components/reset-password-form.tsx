import classes from "./auth-form.module.css";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { EyeIcon, EyeSlashIcon } from "../../../components/icons/eye";
import { ROUTES } from "../../../app/constants/routesPaths";
import { usePasswordResetStore } from "../../../app/contexts/password-reset-context/usePasswordResetStore";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordFormSchema, type ResetPasswordFormValues } from "../schemas/resetPasswordSchema";
import { passwordResetApi } from "../api/auth.api";
import { handleBackendError } from "../../../app/utils/handleBackendError";


const ResetPasswordForm = () => {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [serverError, setServerError] = useState<string | null>(null);

    const {
        phone,
        resetToken,
        setPhone,
        setResetToken,
        setCurrentStep,
    } = usePasswordResetStore();

    console.log(phone);
    console.log(resetToken);

    useEffect(() => {
        if (!phone || !resetToken) {
            navigate(ROUTES.LOGIN, { replace: true });
        }
    }, [phone, resetToken, navigate]);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ResetPasswordFormValues>({
        resolver: zodResolver(resetPasswordFormSchema),
        defaultValues: {
            newPassword: "",
            confirmPassword: "",
        },
    });

    const clearResetState = () => {
        setPhone(null);
        setResetToken(null);
        setCurrentStep("phone");
    };

    const onSubmit = async (data: ResetPasswordFormValues) => {
        if (!phone || !resetToken) return;

        setServerError(null);

        try {
            await passwordResetApi.resetPassword({
                phone,
                resetToken,
                newPassword: data.newPassword,
            });

            clearResetState();
            navigate(ROUTES.LOGIN, { replace: true });
        } catch (error) {
            const message = handleBackendError(error);
            setServerError(message);
        }
    };


    return <div className={classes.formContainer}>
        <h1 className={classes.h1}>
            تغيير كلمة المرور
        </h1>
        <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
            <div className={classes.formInput}>
                <label className={classes.label}>كلمة المرور الجديدة</label>
                <div className={classes.inputWrapper}>
                    <input
                        className={classes.input}
                        type={showPassword ? "text" : "password"}
                        {...register("newPassword")}
                        placeholder="كلمة المرور الجديدة" />
                    {
                        showPassword ?
                            <EyeSlashIcon onClick={() => {
                                setShowPassword(prev => !prev)
                            }} /> :
                            <EyeIcon onClick={() => {
                                setShowPassword(prev => !prev)
                            }} />
                    }
                </div>
                {
                    errors.newPassword && (<p className={classes.error}>{errors.newPassword.message}</p>)
                }
            </div>
            <div className={classes.formInput}>
                <label className={classes.label}>تأكيد كلمة المرور الجديدة</label>
                <div className={classes.inputWrapper}>
                    <input
                        className={classes.input}
                        type={showPassword ? "text" : "password"}
                        placeholder="تأكيد كلمة المرور الجديدة"
                        {...register("confirmPassword")} />
                    {
                        showPassword ?
                            <EyeSlashIcon onClick={() => {
                                setShowPassword(prev => !prev)
                            }} /> :
                            <EyeIcon onClick={() => {
                                setShowPassword(prev => !prev)
                            }} />
                    }
                </div>
                {
                    errors.confirmPassword &&
                    (<p className={classes.error}>{errors.confirmPassword.message}</p>)
                }
            </div>
            {
                serverError &&
                (<p className={classes.error}>{serverError}</p>)
            }
            <Link className={classes.link} to={ROUTES.LOGIN}>
                العودة إلى تسجيل الدخول
            </Link>
            <button className={classes.btn} type="submit" disabled={isSubmitting}>
                {isSubmitting ? "جاري تغيير كلمة المرور..." : "تغيير كلمة المرور"}
            </button>
        </form>
    </div>
};
export default ResetPasswordForm;