import classes from "./search-input.module.css";
import { useEffect, useState } from "react";
import { useDebounce } from "../../app/hooks/useDebounce";

type SearchInputProps = {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    delay?: number;
};

const SearchInput = (
    {
        value,
        onChange,
        placeholder,
        delay = 500,
    }: SearchInputProps) => {

    const [inputValue, setInputValue] = useState(value);

    const debouncedValue = useDebounce(inputValue, delay);

    useEffect(() => {

        onChange(debouncedValue);

    }, [debouncedValue, onChange]);

    useEffect(() => {

        const updateInputVal = () => {
            setInputValue(value);
        };

        updateInputVal();

    }, [value]);

    return (
        <input
            className={classes.input}
            type="text"
            placeholder={placeholder}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)} />
    );
};

export default SearchInput;