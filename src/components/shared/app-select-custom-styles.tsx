import type { StylesConfig } from "react-select";

type Option = {
    value: string;
    label: string;
};

export const customStyles: StylesConfig<Option, false> = {
    control: (base, state) => ({
        ...base,
        backgroundColor: state.isFocused
            ? "var(--bg-input-focus)"
            : "var(--bg-input)",
        borderColor: state.isFocused
            ? "var(--main-color)"
            : "var(--border-color)",
        boxShadow: state.isFocused
            ? "0 0 0 3px var(--main-color-soft)"
            : "none",
        borderRadius: "10px",
        minHeight: "42px",
        transition: "all 0.2s ease",
        "&:hover": {
            borderColor: "var(--main-color-hover)",
        },
    }),

    menu: (base) => ({
        ...base,
        backgroundColor: "var(--bg-surface)",
        borderRadius: "12px",
        boxShadow: "var(--shadow-lg)",
        overflow: "hidden",
        marginTop: "6px",
    }),

    option: (base, state) => ({
        ...base,
        backgroundColor: state.isSelected
            ? "var(--main-color)"
            : state.isFocused
                ? "var(--bg-card-hover)"
                : "transparent",
        color: state.isSelected
            ? "white"
            : "var(--text-primary)",
        cursor: "pointer",
        padding: "10px 12px",
        transition: "all 0.15s ease",
        ":active": {
            backgroundColor: "var(--main-color-active)",
            color: "white",
        },
    }),

    singleValue: (base) => ({
        ...base,
        color: "var(--text-primary)",
    }),

    placeholder: (base) => ({
        ...base,
        color: "var(--text-placeholder)",
    }),

    input: (base) => ({
        ...base,
        color: "var(--text-primary)",
    }),

    dropdownIndicator: (base, state) => ({
        ...base,
        color: state.isFocused
            ? "var(--main-color)"
            : "var(--icon-color)",
        ":hover": {
            color: "var(--main-color-hover)",
        },
    }),

    indicatorSeparator: () => ({
        display: "none",
    }),
};