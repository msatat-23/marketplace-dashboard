import ResetPasswordForm from "../../features/auth/components/reset-password-form";
import classes from "./auth.module.css";



export default function ResetPassword() {


    return <div className={classes.authPage}>
        <h1 className={classes.h1}>تغيير كلمة المرور</h1>
        <ResetPasswordForm />
    </div>
};