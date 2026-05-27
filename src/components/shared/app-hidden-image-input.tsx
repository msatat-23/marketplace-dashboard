import type { ChangeEventHandler, RefObject } from "react";




type AppHiddenImageInputProps = {
    inputRef: RefObject<HTMLInputElement | null>,
    onChange: ChangeEventHandler<HTMLInputElement>;
};

const AppHiddenImageInput = (
    {
        inputRef,
        onChange }: AppHiddenImageInputProps) => {



    return (
        <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={onChange}
            style={{ display: "none" }} />
    );
};
export default AppHiddenImageInput;
