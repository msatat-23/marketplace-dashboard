import classes from "./auth-form.module.css";
import { Link } from "react-router";
import "./auth.css";
import { ROUTES } from "../../../app/constants/routesPaths";

const EnterCodeForm = () => {


    return <div className={`${classes.formContainer} smallContainer`}>
        <h1 className={classes.h1}>
            تم إرسال كود تغيير كلمة المرور إلى الواتساب
        </h1>
        <div className={classes.form}>
            <div className={classes.formInput}>
                <label className={classes.label}>الكود</label>
                <div className={classes.inputWrapper}>
                    <input
                        className={classes.input}
                        type="text"
                        placeholder="xxxxxx" />
                </div>
                <Link className={classes.link} to={ROUTES.LOGIN}>العودة إلى تسجيل الدخول</Link>
            </div>
            <button className={classes.btn}>
                إرسال الكود
            </button>
        </div>
    </div>
};
export default EnterCodeForm;