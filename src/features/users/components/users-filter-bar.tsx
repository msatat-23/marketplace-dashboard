import classes from "./users-filter-bar.module.css";
import type { UsersFilters } from "../types/users.types";

type UsersFilterBarProps = {
    filters: UsersFilters;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: UsersFilters["status"]) => void;
    onRoleChange: (value: UsersFilters["role"]) => void;
    onCityChange: (value: string) => void;
    onSortByChange: (value: UsersFilters["sortBy"]) => void;
    onSortOrderChange: (value: UsersFilters["sortOrder"]) => void;
    onClearFilters: () => void;
};

export default function UsersFilterBar({
    filters,
    onSearchChange,
    onStatusChange,
    onRoleChange,
    onCityChange,
    onSortByChange,
    onSortOrderChange,
    onClearFilters,
}: UsersFilterBarProps) {
    return (
        <section className={classes.filterBar}>
            <div className={classes.grid}>
                <div className={classes.field}>
                    <label className={classes.label}>البحث</label>
                    <input
                        type="text"
                        className={classes.input}
                        placeholder="ابحث بالاسم أو الهاتف أو الإيميل"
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
                            onStatusChange(e.target.value as UsersFilters["status"])
                        }
                    >
                        <option value="ALL">الكل</option>
                        <option value="ACTIVE">نشط</option>
                        <option value="PENDING">معلق</option>
                        <option value="SUSPENDED">موقوف</option>
                    </select>
                </div>

                <div className={classes.field}>
                    <label className={classes.label}>الدور</label>
                    <select
                        className={classes.select}
                        value={filters.role}
                        onChange={(e) =>
                            onRoleChange(e.target.value as UsersFilters["role"])
                        }
                    >
                        <option value="ALL">الكل</option>
                        <option value="USER">User</option>
                        <option value="ADMIN">Admin</option>
                        <option value="SUPERADMIN">Super Admin</option>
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
                            onSortByChange(e.target.value as UsersFilters["sortBy"])
                        }
                    >
                        <option value="createdAt">تاريخ الإنشاء</option>
                        <option value="fullName">الاسم</option>
                        <option value="lastLoginAt">آخر تسجيل دخول</option>
                        <option value="status">الحالة</option>
                    </select>
                </div>

                <div className={classes.field}>
                    <label className={classes.label}>اتجاه الترتيب</label>
                    <select
                        className={classes.select}
                        value={filters.sortOrder}
                        onChange={(e) =>
                            onSortOrderChange(e.target.value as UsersFilters["sortOrder"])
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