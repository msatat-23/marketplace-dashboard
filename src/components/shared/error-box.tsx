
import type { ReactNode } from "react";
import classes from "./error-box.module.css";


type ErrorBoxProps = {
    children: ReactNode;
};

const ErrorBox = ({ children }: ErrorBoxProps) => {



    return (
        <div className={classes.errorBox}>
            {children}
        </div>
    )
}

export default ErrorBox;
