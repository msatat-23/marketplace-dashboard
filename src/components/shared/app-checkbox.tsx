import classes from "./app-checkbox.module.css";
import type { ReactNode } from "react";
import { Check } from "lucide-react";

type AppCheckboxProps = {
    label: ReactNode;
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
    id?: string;
    name?: string;
};

const AppCheckbox = (
    {
        label,
        checked,
        onChange,
        disabled = false,
        id,
        name,
    }: AppCheckboxProps) => {



    return (
        <label className={`${classes.checkbox} ${disabled ? classes.disabled : ""}`} data-checked={checked}  >

            <input
                id={id}
                name={name}
                type="checkbox"
                className={classes.input}
                checked={checked}
                disabled={disabled}
                onChange={(e) => onChange(e.target.checked)} />

            <span className={classes.box} aria-hidden="true">
                <Check className={classes.icon} size={14} strokeWidth={3} />
            </span>

            <span className={classes.label}>{label}</span>

        </label>
    );
};
export default AppCheckbox;