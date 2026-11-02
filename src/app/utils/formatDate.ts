
const dateFormatter = new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
});


export const formatDate = (value: string | null) => {

    if (!value) return "--";

    return dateFormatter.format(new Date(value));

};
