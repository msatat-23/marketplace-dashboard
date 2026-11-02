import { useMemo } from "react";
import Select from "react-select";
import { customStyles } from "./app-select-custom-styles";
import type { AppOption } from "../../app/types/filtersTypes";



type AppSelectProps<T extends string> = {
    value: T;
    options: AppOption<T>[];
    onChange: (value: T) => void;
    isSearchable?: boolean;
    placeholder?: string;
    isLoading?: boolean;
    isDisabled?: boolean;
    isClearable?: boolean;
};

const AppSelect = <T extends string>(
    {
        value,
        options,
        onChange,
        isSearchable = false,
        placeholder,
        isLoading = false,
        isDisabled = false,
        isClearable = false,
    }: AppSelectProps<T>) => {


    const selected = useMemo(() =>
        options.find((o) => o.value === value) || null,
        [options, value]);


    return (
        <Select
            options={options}
            value={selected}
            onChange={(option) => onChange(option?.value as T)}
            isSearchable={isSearchable}
            placeholder={placeholder}
            isLoading={isLoading}
            isDisabled={isDisabled}
            isClearable={isClearable}
            classNamePrefix="app-select"
            styles={customStyles}
            menuPlacement="auto" />
    );

};
export default AppSelect;