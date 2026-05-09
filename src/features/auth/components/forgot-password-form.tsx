import classes from "./auth-form.module.css";
import { Link } from "react-router";
import "./auth.css";
import { ROUTES } from "../../../app/constants/routesPaths";

const ForgotPasswordForm = () => {


    return <div className={`${classes.formContainer} smallContainer`}>
        <h1 className={classes.h1}>
            أدخل رقم الهاتف
        </h1>
        <div className={classes.form}>
            <div className={classes.formInput}>
                <label className={classes.label}>رقم الهاتف</label>
                <div className={classes.inputWrapper}>
                    <input
                        className={classes.input}
                        type="text"
                        placeholder="09xxxxxxxx" />
                </div>
                <Link className={classes.link} to={ROUTES.LOGIN}>العودة إلى تسجيل الدخول</Link>
            </div>
            <button className={classes.btn}>
                تغيير كلمة المرور
            </button>
        </div>
    </div>
};
export default ForgotPasswordForm;