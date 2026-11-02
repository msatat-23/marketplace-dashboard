import DetailsPageHeader from "../../../components/shared/details-page-header";



type UserDetailsHeaderProps = {
    fullName: string;
    role: string;
    city: string | undefined;
    status: string;
    onBack: () => void;
    onRefresh: () => void;
};



const UserDetailsHeader = (
    {
        fullName,
        role,
        city,
        status,
        onBack,
        onRefresh,
    }: UserDetailsHeaderProps) => {


    return (
        <DetailsPageHeader
            title={fullName}
            subtitle="عرض تفاصيل المستخدم وإدارة حالته وصلاحياته داخل المنصة"
            badges={[
                { label: "الدور", value: role },
                { label: "الحالة", value: status },
                ...(
                    city
                        ? [{ label: "المدينة", value: city }]
                        : []
                )
            ]}
            onBack={onBack}
            onRefresh={onRefresh} />
    );
};
export default UserDetailsHeader;