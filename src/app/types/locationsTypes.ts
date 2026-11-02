

export type CitySelectOption = {
    value: string;
    label: string;
};

export type SearchCitiesQuery = {
    q: string;
    limit: number;
};

export type SearchCitiesResponse = {
    items: CitySelectOption[];
};