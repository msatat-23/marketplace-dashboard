import classes from "./page-header.module.css";


type PageType = "users" | "store-applications";

type PageContentType = {
    title: string;
    subtitle: string;
    totalText: string;
};

const pageContent = {

    "users": {
        title: "إدارة المستخدمين",
        subtitle: "عرض وإدارة حسابات المستخدمين داخل المنصة",
        totalText: "إجمالي المستخدمين",
    },
    "store-applications": {
        title: "طلبات المتاجر",
        subtitle: "مراجعة وإدارة طلبات إنشاء المتاجر داخل المنصة",
        totalText: "إجمالي الطلبات",
    }

} satisfies Record<PageType, PageContentType>;

type PageHeaderProps = {
    page: PageType;
    total: number;
    onRefresh: () => void;
};


const PageHeader = (
    {
        page,
        total,
        onRefresh
    }: PageHeaderProps) => {


    const content = pageContent[page];


    return (
        <section className={classes.header}>

            <div>
                <h1 className={classes.title}>{content.title}</h1>
                <p className={classes.subtitle}>
                    {content.subtitle}
                </p>
            </div>

            <div className={classes.actions}>
                <span className={classes.countBadge}>
                    {content.totalText}: {total}
                </span>
                <button
                    type="button"
                    className={classes.refreshButton}
                    onClick={onRefresh}>
                    تحديث
                </button>
            </div>

        </section>
    );
};

export default PageHeader;
