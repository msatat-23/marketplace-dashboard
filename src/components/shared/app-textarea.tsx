import classes from "./app-textarea.module.css";



type AppTextAreaProps = {
    value: string;
    onChange: (val: string) => void;
    placeholder: string;
};


const AppTextArea = (
    {
        value,
        onChange,
        placeholder
    }: AppTextAreaProps) => {


    return (
        <textarea
            className={classes.textarea}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder} />
    )
}

export default AppTextArea;
