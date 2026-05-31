import ActionBtn from "./action-btn";

type RequestChangesBtnProps = {
    onClick: () => void;
    loading?: boolean;
    disabled?: boolean;
    text?: string;
    fullWidth?: boolean;
};

const RequestChangesBtn = (
    {
        onClick,
        loading = false,
        disabled = false,
        text = "طلب تعديلات",
        fullWidth = false,
    }: RequestChangesBtnProps) => {


    return (
        <ActionBtn
            type="button"
            text={text}
            onClick={onClick}
            loading={loading}
            disabled={disabled}
            variant="primary"
            fullWidth={fullWidth} />
    );
};

export default RequestChangesBtn;