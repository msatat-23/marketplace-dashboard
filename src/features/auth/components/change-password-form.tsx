import classes from "./auth-form.module.css";
import { useState } from "react";
import { Link } from "react-router";
import { EyeIcon, EyeSlashIcon } from "../../../components/icons/eye";
import { ROUTES } from "../../../app/constants/routesPaths";


const LoginForm = () => {

    const [showPassword, setShowPassword] = useState(false);

    return <div className={classes.formContainer}>
        <h1 className={classes.h1}>

        </h1>
        <div className={classes.form}>
            <div className={classes.formInput}>
                <label className={classes.label}>كلمة المرور القديمة</label>
                <div className={classes.inputWrapper}>
                    <input
                        className={classes.input}
                        type={showPassword ? "text" : "password"}
                        placeholder="كلمة المرور القديمة" />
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
            </div>
            <div className={classes.formInput}>
                <label className={classes.label}>كلمة المرور الجديدة</label>
                <div className={classes.inputWrapper}>
                    <input
                        className={classes.input}
                        type={showPassword ? "text" : "password"}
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
            </div>
            <Link to={ROUTES.LOGIN}>العودة إلى تسجيل الدخول</Link>
            <button className={classes.btn}>
                تغيير كلمة المرور
            </button>
        </div>
    </div>
};
export default LoginForm;