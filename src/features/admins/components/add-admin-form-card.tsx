import SubmitBtn from "../../../components/btns/submit-btn";
import AppInput from "../../../components/shared/app-input";
import AppInputError from "../../../components/shared/app-input-error";
import AppSelect from "../../../components/shared/app-select";
import DetailsSectionCard from "../../../components/shared/details-section-card";
import FieldWrapper from "../../../components/shared/field-wrapper";
import { adminRoleOptions } from "../constants/admin-role-options";
import { useAddAdminPage } from "../hooks/useAddAdminPage";
import type { AdminRole } from "../types/add-admin.types";
import classes from "./add-admin-form-card.module.css";

const AddAdminFormCard = () => {

    const {
        form,
        successMessage,
        loadingCreate,
        error,
        updateField,
        submit,
    } = useAddAdminPage();


    return (
        <DetailsSectionCard title="إضافة حساب إداري">

            <div className={classes.content}>
                <p className={classes.description}>
                    يمكن للسوبر أدمن إنشاء حساب إداري جديد أو حساب سوبر أدمن جديد،
                    وسيتم إرسال رمز التحقق إلى واتساب ليتم تفعيل الحساب لاحقًا.
                </p>

                {
                    error
                        ? <AppInputError error={error} />
                        : null
                }

                {
                    successMessage
                        ? <p className={classes.successMessage}>{successMessage}</p>
                        : null
                }

                <div className={classes.fields}>

                    <FieldWrapper label="الاسم الكامل">
                        <AppInput
                            type="text"
                            value={form.fullName}
                            onChange={(value) => updateField("fullName", value)}
                            placeholder="أدخل الاسم الكامل" />
                    </FieldWrapper>

                    <FieldWrapper label="رقم الهاتف">
                        <AppInput
                            type="text"
                            value={form.phone}
                            onChange={(value) => updateField("phone", value)}
                            placeholder="أدخل رقم الهاتف" />
                    </FieldWrapper>

                    <FieldWrapper label="كلمة المرور">
                        <AppInput
                            type="password"
                            value={form.password}
                            onChange={(value) => updateField("password", value)}
                            placeholder="أدخل كلمة المرور" />
                    </FieldWrapper>

                    <FieldWrapper label="نوع الحساب">
                        <AppSelect<AdminRole>
                            options={adminRoleOptions}
                            value={form.role}
                            onChange={(value) => updateField("role", value)} />
                    </FieldWrapper>

                </div>

                <div className={classes.actions}>
                    <SubmitBtn
                        type="button"
                        onClick={() => submit()}
                        loading={loadingCreate}
                        text="إنشاء الحساب الإداري" />
                </div>

            </div>

        </DetailsSectionCard>
    );
};

export default AddAdminFormCard;