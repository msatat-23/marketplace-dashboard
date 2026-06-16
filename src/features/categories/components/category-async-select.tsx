import { useState } from "react";
import Select from "react-select";
import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "../../../app/hooks/useDebounce";
import { customStyles } from "../../../components/shared/app-select-custom-styles";
import { searchCategoriesOptionsRequest } from "../api/category-options.api";
import type { AppOption } from "../../../app/types/filtersTypes";
import type { CategoryParentValue } from "../types/categories.types";



type CategoryAsyncSelectProps = {
    value: CategoryParentValue;
    onChange: (value: CategoryParentValue) => void;
    placeholder?: string;
    isClearable?: boolean;
    minSearchLength?: number;
    excludeId?: string;
    onlyActive?: boolean;
    includeRootOption?: boolean;
    rootOptionLabel?: string;
};


const DEFAULT_LIMIT = 20;






const CategoryAsyncSelect = ({
    value,
    onChange,
    placeholder = "اختر التصنيف الأب",
    isClearable = true,
    minSearchLength = 2,
    excludeId,
    onlyActive,
    includeRootOption = true,
    rootOptionLabel = "بدون أب - تصنيف رئيسي"
}: CategoryAsyncSelectProps) => {

    const rootOption: AppOption<""> = {
        value: "",
        label: rootOptionLabel,
    };

    const [inputValue, setInputValue] = useState("");

    const debouncedInput = useDebounce(inputValue, 400);

    const search = debouncedInput.trim();

    const shouldFetch =
        search.length === 0 ||
        search.length >= minSearchLength;



    const { data, isFetching } = useQuery({
        queryKey: [
            "categories-options",
            {
                q: search,
                limit: DEFAULT_LIMIT,
                excludeId,
                onlyActive,
            },
        ],
        queryFn: () =>
            searchCategoriesOptionsRequest({
                q: search,
                limit: DEFAULT_LIMIT,
                excludeId,
                onlyActive,
            }),
        enabled: shouldFetch,
    });


    const fetchedOptions = data?.items ?? [];


    const options: AppOption<CategoryParentValue>[] = [
        ...(includeRootOption ? [rootOption] : []),
        ...fetchedOptions,
    ];


    const selectedOption =
        options.find((option) => option.value === value) ?? null;

    return (
        <Select<AppOption<CategoryParentValue>, false>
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
                    : "لا توجد تصنيفات مطابقة"
            }
            classNamePrefix="app-select"
            styles={customStyles} />
    );
};

export default CategoryAsyncSelect;