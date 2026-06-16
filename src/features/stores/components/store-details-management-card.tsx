import classes from "./store-details-management-card.module.css";
import FieldWrapper from "../../../components/shared/field-wrapper";
import AppSelect from "../../../components/shared/app-select";
import AppInputError from "../../../components/shared/app-input-error";
import DetailsSectionCard from "../../../components/shared/details-section-card";
import { storeStatusOptions } from "../constants/stores-select-options";
import type { StoreStatus } from "../types/stores.types";
import type { StoreDetails } from "../types/store-details.types";

type VerificationValue = "VERIFIED" | "UNVERIFIED";

type StoreDetailsManagementCardProps = {
    store: StoreDetails;
    loadingStatus: boolean;
    loadingVerification: boolean;
    error: string | null;
    onUpdateStatus: (status: StoreStatus) => Promise<void>;
    onUpdateVerification: (isVerified: boolean) => Promise<void>;
};

const verificationOptions: { value: VerificationValue; label: string }[] = [
    {
        value: "VERIFIED",
        label: "موثق",
    },
    {
        value: "UNVERIFIED",
        label: "غير موثق",
    },
];

const StoreDetailsManagementCard = (
    {
        store,
        loadingStatus,
        loadingVerification,
        error,
        onUpdateStatus,
        onUpdateVerification,
    }: StoreDetailsManagementCardProps) => {


    const statusOptions = storeStatusOptions.filter(
        (item) => item.value !== "ALL"
    ) as { value: StoreStatus; label: string }[];


    const verificationValue: VerificationValue =
        store.isVerified ? "VERIFIED" : "UNVERIFIED";


    return (
        <DetailsSectionCard title="إجراءات الإدارة">

            <div className={classes.grid}>

                <FieldWrapper label="تغيير الحالة">
                    <AppSelect<StoreStatus>
                        value={store.status}
                        options={statusOptions}
                        onChange={(value) => void onUpdateStatus(value)}
                        isDisabled={loadingStatus} />
                </FieldWrapper>

                <FieldWrapper label="تغيير التوثيق">
                    <AppSelect<VerificationValue>
                        value={verificationValue}
                        options={verificationOptions}
                        onChange={(value) => onUpdateVerification(value === "VERIFIED")}
                        isDisabled={loadingVerification} />
                </FieldWrapper>

            </div>

            {
                error
                    ? <AppInputError error={error} />
                    : null
            }

        </DetailsSectionCard>
    );
};

export default StoreDetailsManagementCard;