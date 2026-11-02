import classes from "./auth-form.module.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { EyeIcon, EyeSlashIcon } from "../../../components/icons/eye";
import { ROUTES } from "../../../app/constants/routesPaths";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schemas/loginSchema";
import type { LoginFormValues } from "../schemas/loginSchema";
import { loginRequest } from "../api/auth.api";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import { useAuthStore } from "../../../app/contexts/auth-context/useAuthStore";

const LoginForm = () => {

    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [serverError, setServerError] = useState<string | null>(null);

    const { login } = useAuthStore();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            phone: "",
            password: "",
        },
    });

    const onSubmit = async (values: LoginFormValues) => {
        try {
            setServerError(null);

            const result = await loginRequest(values);

            console.log(result)

            login({
                token: result.data.accessToken,
                refreshToken: result.data.refreshToken,
                user: result.data.user
            });

            navigate("/");

        } catch (error) {
            const message = handleBackendError(error);
            setServerError(message);
        }
    };

    return (
        <div className={classes.formContainer}>
            <h1 className={classes.h1}>تسجيل الدخول</h1>

            <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
                <div className={classes.formInput}>
                    <label className={classes.label}>رقم الهاتف</label>
                    <div className={classes.inputWrapper}>
                        <input
                            className={classes.input}
                            type="text"
                            placeholder="09xxxxxxxx"
                            {...register("phone")}
                            inputMode="numeric"
                        />
                    </div>
                    {
                        errors.phone &&
                        (<p className={classes.error}>{errors.phone.message}</p>)
                    }
                </div>
                <div className={classes.formInput}>
                    <label className={classes.label}>كلمة المرور</label>
                    <div className={classes.inputWrapper}>
                        <input
                            className={classes.input}
                            type={showPassword ? "text" : "password"}
                            placeholder="كلمة المرور"
                            {...register("password")}
                        />

                        {
                            showPassword ?
                                (<EyeSlashIcon onClick={() => setShowPassword((prev) => !prev)} />) :
                                (<EyeIcon onClick={() => setShowPassword((prev) => !prev)} />)
                        }
                    </div>
                    {
                        errors.password && (<p className={classes.error}>{errors.password.message}</p>)
                    }
                    <Link className={classes.link} to={ROUTES.FORGOTPASSWORD}>
                        هل نسيت كلمة المرور؟
                    </Link>
                </div>

                {
                    serverError &&
                    <p className={classes.error}>{serverError}</p>
                }
                <button className={classes.btn} type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
                </button>
            </form>
        </div>
    );
};

export default LoginForm;