import { useState } from "react";
import Select from "react-select";
import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "../../app/hooks/useDebounce";
import { customStyles } from "./app-select-custom-styles";
import { searchCitiesRequest } from "../../app/api/locations.api";
import type { AppOption } from "../../app/types/filtersTypes";

type CityOption = AppOption<string>;

type CityAsyncSelectProps = {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    isClearable?: boolean;
    minSearchLength?: number;
};

const DEFAULT_LIMIT = 20;

export default function CityAsyncSelect({
    value,
    onChange,
    placeholder = "اختر المدينة",
    isClearable = true,
    minSearchLength = 2,
}: CityAsyncSelectProps) {


    const [inputValue, setInputValue] = useState("");


    const debouncedInput = useDebounce(inputValue, 400);
    const search = debouncedInput.trim();

    const shouldFetch = search.length === 0 || search.length >= minSearchLength;

    const {
        data,
        isFetching
    } = useQuery({

        queryKey: ["cities-options", { q: search, limit: DEFAULT_LIMIT }],
        queryFn: () =>
            searchCitiesRequest({
                q: search,
                limit: DEFAULT_LIMIT,
            }),
        enabled: shouldFetch,

    });

    const options = data?.items ?? [];

    const selectedOption =
        options.find((o) => o.value === value) ?? null;


    return (
        <Select<CityOption, false>
            options={options}
            value={selectedOption}
            onChange={(option) => {
                onChange(option?.value ?? "");
            }}
            inputValue={inputValue}
            onInputChange={(newValue, meta) => {
                if (meta.action === "input-change") {
                    setInputValue(newValue);
                }

                if (meta.action === "menu-close") {
                    setInputValue("");
                }

                return newValue;
            }}
            isSearchable
            isLoading={isFetching}
            isClearable={isClearable}
            placeholder={placeholder}
            noOptionsMessage={() =>
                search.length > 0 && search.length < minSearchLength
                    ? `اكتب ${minSearchLength} أحرف على الأقل`
                    : "لا توجد مدن مطابقة"
            }
            classNamePrefix="app-select"
            styles={customStyles} />
    );
};