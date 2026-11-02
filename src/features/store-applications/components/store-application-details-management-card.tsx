import { useMemo, useState } from "react";
import ApproveBtn from "../../../components/btns/approve-btn";
import RejectBtn from "../../../components/btns/reject-btn";
import RequestChangesBtn from "../../../components/btns/request-changes-btn";
import AppInputError from "../../../components/shared/app-input-error";
import AppTextArea from "../../../components/shared/app-textarea";
import DetailsSectionCard from "../../../components/shared/details-section-card";
import FieldWrapper from "../../../components/shared/field-wrapper";
import type { StoreApplicationDetails } from "../types/store-application-details.types";
import classes from "./store-application-details-management-card.module.css";

type RejectPayload = {
    rejectionReason: string;
    adminNotes?: string;
};

type RequestChangesPayload = {
    adminNotes: string;
};

type StoreApplicationDetailsManagementCardProps = {
    application: StoreApplicationDetails;
    loadingApprove: boolean;
    loadingReject: boolean;
    loadingRequestChanges: boolean;
    error: string | null;
    onApprove: () => Promise<void>;
    onReject: (payload: RejectPayload) => Promise<void>;
    onRequestChanges: (payload: RequestChangesPayload) => Promise<void>;
};

const StoreApplicationDetailsManagementCard = (
    {
        application,
        loadingApprove,
        loadingReject,
        loadingRequestChanges,
        error,
        onApprove,
        onReject,
        onRequestChanges,
    }: StoreApplicationDetailsManagementCardProps) => {


    const [rejectionReason, setRejectionReason] = useState("");
    const [rejectAdminNotes, setRejectAdminNotes] = useState("");
    const [requestChangesNotes, setRequestChangesNotes] = useState("");

    const canManage = application.status === "PENDING";

    const disableAllActions = useMemo(
        () =>
            !canManage ||
            loadingApprove ||
            loadingReject ||
            loadingRequestChanges,
        [canManage, loadingApprove, loadingReject, loadingRequestChanges]
    );


    const handleApprove = async () => {
        if (!canManage) return;
        await onApprove();
    };


    const handleReject = async () => {
        if (!canManage) return;

        const trimmedReason = rejectionReason.trim();
        const trimmedNotes = rejectAdminNotes.trim();

        if (trimmedReason.length < 3) return;

        await onReject({
            rejectionReason: trimmedReason,
            adminNotes: trimmedNotes || undefined,
        });

        setRejectionReason("");
        setRejectAdminNotes("");
    };


    const handleRequestChanges = async () => {
        if (!canManage) return;

        const trimmedNotes = requestChangesNotes.trim();

        if (trimmedNotes.length < 3) return;

        await onRequestChanges({
            adminNotes: trimmedNotes,
        });

        setRequestChangesNotes("");
    };


    return (
        <DetailsSectionCard title="إجراءات الإدارة">
            {
                !canManage
                    ? <AppInputError error='لا يمكن تنفيذ إجراءات على الطلب إلا إذا كانت حالته "PENDING".' />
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
                            الموافقة على الطلب
                        </h3>
                        <p className={classes.actionDescription}>
                            سيتم اعتماد الطلب وإنشاء متجر جديد لصاحب الطلب.
                        </p>

                    </div>

                    <div className={classes.actionsRow}>
                        <ApproveBtn
                            onClick={() => void handleApprove()}
                            loading={loadingApprove}
                            disabled={disableAllActions}
                            text="موافقة على الطلب" />
                    </div>

                </section>

                <section className={classes.actionCard}>

                    <div className={classes.actionHeader}>

                        <h3 className={classes.actionTitle}>
                            رفض الطلب
                        </h3>
                        <p className={classes.actionDescription}>
                            يجب كتابة سبب الرفض بشكل واضح، ويمكن إضافة ملاحظات داخلية.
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
                            onClick={() => void handleReject()}
                            loading={loadingReject}
                            disabled={
                                disableAllActions || rejectionReason.trim().length < 3
                            }
                            text="رفض الطلب" />
                    </div>

                </section>

                <section className={classes.actionCard}>

                    <div className={classes.actionHeader}>

                        <h3 className={classes.actionTitle}>
                            طلب تعديلات
                        </h3>
                        <p className={classes.actionDescription}>
                            اكتب الملاحظات المطلوبة ليتمكن مقدم الطلب من تعديل البيانات.
                        </p>

                    </div>

                    <FieldWrapper label="ملاحظات التعديل">
                        <AppTextArea
                            value={requestChangesNotes}
                            onChange={setRequestChangesNotes}
                            placeholder="اكتب التعديلات المطلوبة..." />
                    </FieldWrapper>

                    <div className={classes.actionsRow}>
                        <RequestChangesBtn
                            onClick={() => void handleRequestChanges()}
                            loading={loadingRequestChanges}
                            disabled={
                                disableAllActions || requestChangesNotes.trim().length < 3
                            }
                            text="طلب تعديلات" />
                    </div>

                </section>

            </div>
        </DetailsSectionCard>
    );
};

export default StoreApplicationDetailsManagementCard;