import ActionBtn from "./action-btn";

type RejectBtnProps = {
    onClick: () => void;
    loading?: boolean;
    disabled?: boolean;
    text?: string;
    fullWidth?: boolean;
};

const RejectBtn = (
    {
        onClick,
        loading = false,
        disabled = false,
        text = "رفض",
        fullWidth = false,
    }: RejectBtnProps) => {


    return (
        <ActionBtn
            type="button"
            text={text}
            onClick={onClick}
            loading={loading}
            disabled={disabled}
            variant="danger"
            fullWidth={fullWidth} />
    );
};

export default RejectBtn;