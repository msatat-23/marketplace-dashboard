import LoginForm from "../../features/auth/components/login-form";
import classes from "./auth.module.css";



export default function Login() {

    return <div className={classes.authPage}>
        <h1 className={classes.h1}>مرحبًا بعودتك</h1>
        <LoginForm />
    </div>
};