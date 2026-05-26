import classes from "./app-input.module.css";
import type { HTMLInputTypeAttribute } from "react";


type AppInputValueType = string | number;

type AppInputProps<T> = {
    type: HTMLInputTypeAttribute;
    value: T,
    placeholder: string,
    onChange: (value: T) => void
};


const AppInput = <T extends AppInputValueType>(
    {
        type,
        value,
        placeholder,
        onChange
    }: AppInputProps<T>) => {



    return (
        <input
            className={classes.input}
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value as T)}
            placeholder={placeholder} />
    );
};

export default AppInput
