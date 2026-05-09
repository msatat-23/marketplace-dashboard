import ForgotPasswordForm from "../../features/auth/components/forgot-password-form";
import classes from "./auth.module.css";



export default function ForgotPassword() {

    return <div className={classes.authPage}>
        <h1 className={classes.h1}>هل نسيت كلمة المرور</h1>
        <ForgotPasswordForm />
    </div>
};