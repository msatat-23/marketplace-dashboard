import PageHeader from "../../../components/shared/page-header";


type CategoriesPageHeaderProps = {
    totalCategories: number;
    onRefresh: () => void;
    onAddCategory: () => void;
};

const CategoriesPageHeader = ({
    totalCategories,
    onRefresh,
    onAddCategory,
}: CategoriesPageHeaderProps) => {


    return (

        <PageHeader
            page="categories"
            total={totalCategories}
            onRefresh={onRefresh}
            onAdd={onAddCategory}
            addActionTitle="إضافة تصنيف" />
    );
};

export default CategoriesPageHeader;