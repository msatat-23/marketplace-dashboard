import { useMemo, useState } from "react";
import ApproveBtn from "../../../components/btns/approve-btn";
import RejectBtn from "../../../components/btns/reject-btn";
import AppInputError from "../../../components/shared/app-input-error";
import AppTextArea from "../../../components/shared/app-textarea";
import DetailsSectionCard from "../../../components/shared/details-section-card";
import FieldWrapper from "../../../components/shared/field-wrapper";
import type { ListingDetails } from "../types/listing-details.types";
import classes from "./listing-details-management-card.module.css";

type ApprovePayload = {
    adminNotes?: string;
};

type RejectPayload = {
    rejectionReason: string;
    adminNotes?: string;
};

type ListingDetailsManagementCardProps = {
    listing: ListingDetails;
    loadingApprove: boolean;
    loadingReject: boolean;
    error: string | null;
    onApprove: (payload?: ApprovePayload) => Promise<void>;
    onReject: (payload: RejectPayload) => Promise<void>;
};

const ListingDetailsManagementCard = (
    {
        listing,
        loadingApprove,
        loadingReject,
        error,
        onApprove,
        onReject,
    }: ListingDetailsManagementCardProps) => {


    const [approveAdminNotes, setApproveAdminNotes] = useState("");
    const [rejectionReason, setRejectionReason] = useState("");
    const [rejectAdminNotes, setRejectAdminNotes] = useState("");


    const canManage =
        listing.sellerType === "USER" &&
        listing.status === "PENDING";


    const disableAllActions = useMemo(
        () => !canManage || loadingApprove || loadingReject,
        [canManage, loadingApprove, loadingReject]
    );


    const managementMessage = useMemo(() => {
        if (listing.sellerType !== "USER") {
            return "إعلانات المتاجر لا تحتاج إلى مراجعة إدارية يدوية.";
        }

        if (listing.status !== "PENDING") {
            return 'لا يمكن تنفيذ إجراءات المراجعة إلا إذا كانت حالة الإعلان "PENDING".';
        }

        return null;
    }, [listing.sellerType, listing.status]);


    const handleApprove = async () => {
        if (!canManage) {
            return;
        }


        const trimmedNotes = approveAdminNotes.trim();


        await onApprove({
            adminNotes: trimmedNotes || undefined,
        });


        setApproveAdminNotes("");
    };


    const handleReject = async () => {
        if (!canManage) {
            return;
        }

        const trimmedReason = rejectionReason.trim();
        const trimmedNotes = rejectAdminNotes.trim();

        if (trimmedReason.length < 3) {
            return;
        }


        await onReject({
            rejectionReason: trimmedReason,
            adminNotes: trimmedNotes || undefined,
        });


        setRejectionReason("");
        setRejectAdminNotes("");
    };

    if (listing.status !== "PENDING") {
        return null;
    }

    return (
        <DetailsSectionCard title="إجراءات الإدارة">

            {
                managementMessage
                    ? <AppInputError error={managementMessage} />
                    : null
            }

            {
                error
                    ? <AppInputError error={error} />
                    : null
            }

            <div className={classes.sections}>

                <section className={classes.actionCard}>

                    <div className={classes.actionHeader}>

                        <h3 className={classes.actionTitle}>
                            الموافقة على الإعلان
                        </h3>
                        <p className={classes.actionDescription}>
                            ستؤدي الموافقة إلى نشر الإعلان واعتماده رسميًا داخل المنصة.
                        </p>

                    </div>

                    <FieldWrapper label="ملاحظات الإدارة">
                        <AppTextArea
                            value={approveAdminNotes}
                            onChange={setApproveAdminNotes}
                            placeholder="أضف ملاحظة داخلية عند الموافقة (اختياري)..." />
                    </FieldWrapper>

                    <div className={classes.actionsRow}>
                        <ApproveBtn
                            onClick={() => handleApprove()}
                            loading={loadingApprove}
                            disabled={disableAllActions}
                            text="موافقة على الإعلان" />
                    </div>

                </section>

                <section className={classes.actionCard}>

                    <div className={classes.actionHeader}>

                        <h3 className={classes.actionTitle}>رفض الإعلان</h3>
                        <p className={classes.actionDescription}>
                            يجب كتابة سبب واضح للرفض، ويمكن إضافة ملاحظات إدارية إضافية.
                        </p>

                    </div>

                    <div className={classes.fields}>

                        <FieldWrapper label="سبب الرفض">
                            <AppTextArea
                                value={rejectionReason}
                                onChange={setRejectionReason}
                                placeholder="اكتب سبب الرفض..." />
                        </FieldWrapper>

                        <FieldWrapper label="ملاحظات الإدارة">
                            <AppTextArea
                                value={rejectAdminNotes}
                                onChange={setRejectAdminNotes}
                                placeholder="ملاحظات إضافية للإدارة (اختياري)..." />
                        </FieldWrapper>

                    </div>

                    <div className={classes.actionsRow}>

                        <RejectBtn
                            onClick={() => handleReject()}
                            loading={loadingReject}
                            disabled={disableAllActions || rejectionReason.trim().length < 3}
                            text="رفض الإعلان" />

                    </div>

                </section>

            </div>

        </DetailsSectionCard>
    );
};

export default ListingDetailsManagementCard;