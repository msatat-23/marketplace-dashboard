
export type DashboardNavbarProps = {
    onOpenSidebar: () => void;
    searchOpen: boolean;
    toggleSearch: () => void;
};

export type DashboardSidebarProps = {
    isOpen: boolean;
    onClose: () => void;
};

export type SearchType = "listings" | "users" | "categories";

export type SearchContainerProps = {
    searchOpen: boolean;
};

