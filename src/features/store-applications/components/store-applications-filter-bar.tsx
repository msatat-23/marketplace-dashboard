import classes from "./store-applications-filter-bar.module.css";
import type { StoreApplicationsFilters } from "../types/store-applications.types";

type StoreApplicationsFilterBarProps = {
    filters: StoreApplicationsFilters;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: StoreApplicationsFilters["status"]) => void;
    onCityChange: (value: string) => void;
    onSortByChange: (value: StoreApplicationsFilters["sortBy"]) => void;
    onSortOrderChange: (value: StoreApplicationsFilters["sortOrder"]) => void;
    onClearFilters: () => void;
};

export default function StoreApplicationsFilterBar({
    filters,
    onSearchChange,
    onStatusChange,
    onCityChange,
    onSortByChange,
    onSortOrderChange,
    onClearFilters,
}: StoreApplicationsFilterBarProps) {
    return (
        <section className={classes.filterBar}>
            <div className={classes.grid}>
                <div className={classes.field}>
                    <label className={classes.label}>البحث</label>
                    <input
                        type="text"
                        className={classes.input}
                        placeholder="ابحث باسم المتجر أو مقدم الطلب أو الإيميل"
                        value={filters.search}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>

                <div className={classes.field}>
                    <label className={classes.label}>الحالة</label>
                    <select
                        className={classes.select}
                        value={filters.status}
                        onChange={(e) =>
                            onStatusChange(e.target.value as StoreApplicationsFilters["status"])
                        }
                    >
                        <option value="ALL">الكل</option>
                        <option value="PENDING">Pending</option>
                        <option value="APPROVED">Approved</option>
                        <option value="NEEDS_CHANGES">Needs Changes</option>
                        <option value="REJECTED">Rejected</option>
                        <option value="DRAFT">Draft</option>
                        <option value="CANCELLED">Cancelled</option>
                    </select>
                </div>

                <div className={classes.field}>
                    <label className={classes.label}>المدينة</label>
                    <input
                        type="text"
                        className={classes.input}
                        placeholder="city id أو selector لاحقًا"
                        value={filters.cityId}
                        onChange={(e) => onCityChange(e.target.value)}
                    />
                </div>

                <div className={classes.field}>
                    <label className={classes.label}>الترتيب حسب</label>
                    <select
                        className={classes.select}
                        value={filters.sortBy}
                        onChange={(e) =>
                            onSortByChange(e.target.value as StoreApplicationsFilters["sortBy"])
                        }
                    >
                        <option value="createdAt">تاريخ الإنشاء</option>
                        <option value="submittedAt">تاريخ الإرسال</option>
                        <option value="reviewedAt">تاريخ المراجعة</option>
                        <option value="status">الحالة</option>
                    </select>
                </div>

                <div className={classes.field}>
                    <label className={classes.label}>اتجاه الترتيب</label>
                    <select
                        className={classes.select}
                        value={filters.sortOrder}
                        onChange={(e) =>
                            onSortOrderChange(e.target.value as StoreApplicationsFilters["sortOrder"])
                        }
                    >
                        <option value="desc">تنازلي</option>
                        <option value="asc">تصاعدي</option>
                    </select>
                </div>
            </div>

            <div className={classes.actions}>
                <button
                    type="button"
                    className={classes.clearButton}
                    onClick={onClearFilters}
                >
                    مسح الفلاتر
                </button>
            </div>
        </section>
    );
}