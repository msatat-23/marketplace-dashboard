

export const formatDate = (value: string) => {
    return new Intl.DateTimeFormat("en", {
        year: "numeric",
        month: "numeric",
        day: "numeric",
    }).format(new Date(value));
};
