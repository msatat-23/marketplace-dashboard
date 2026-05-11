import EnterCodeForm from "../../features/auth/components/enter-code-form";
import classes from "./auth.module.css";



export default function VerifyCode() {

    return <div className={classes.authPage}>
        <h1 className={classes.h1}>تأكيد رقم الهاتف</h1>
        <EnterCodeForm />
    </div>
};