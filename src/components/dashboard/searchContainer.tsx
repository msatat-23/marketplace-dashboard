import { useState } from "react";
import classes from "./searchContainer.module.css";
import type { SearchContainerProps, SearchType } from "../../app/types/propsTypes";


const mockResults = {
    listings: [
        "إعلان هاتف آيفون 13",
        "إعلان لابتوب Dell",
        "إعلان سيارة كيا",
    ],
    users: [
        "محمد أحمد",
        "سارة علي",
        "أحمد خليل",
    ],
    categories: [
        "إلكترونيات",
        "سيارات",
        "عقارات",
    ],
};


const SearchContainer = ({ searchOpen }: SearchContainerProps) => {

    const [searchType, setSearchType] =
        useState<SearchType>("listings");

    const [query, setQuery] = useState("");

    const currentResults = mockResults[searchType].filter((item) =>
        item.toLowerCase().includes(query.toLowerCase())
    );

    return <div className={`${classes.searchBox} ${searchOpen ? classes.searchBoxOpen : ""}`}
        onClick={(e) => e.stopPropagation()} >
        <div className={classes.searchTop}>
            <select
                className={classes.searchSelect}
                value={searchType}
                onChange={(e) =>
                    setSearchType(e.target.value as SearchType)
                }>
                <option value="listings">الإعلانات</option>
                <option value="users">المستخدمون</option>
                <option value="categories">التصنيفات</option>
            </select>

            <input
                className={classes.searchInput}
                type="text"
                placeholder="ابحث هنا..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
        </div>

        <div className={classes.searchResults}>
            <p className={classes.resultsTitle}>النتائج</p>

            {
                currentResults.length > 0 ?
                    (<ul className={classes.resultsList}>
                        {currentResults.map((item) => (
                            <li key={item} className={classes.resultItem}>
                                <button
                                    type="button"
                                    className={classes.resultButton}>
                                    {item}
                                </button>
                            </li>
                        ))}
                    </ul>) :
                    (
                        <div className={classes.emptyResults}>
                            لا توجد نتائج
                        </div>)
            }
        </div>
    </div>

};
export default SearchContainer;