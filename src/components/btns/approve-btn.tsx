import ActionBtn from "./action-btn";

type ApproveBtnProps = {
    onClick: () => void;
    loading?: boolean;
    disabled?: boolean;
    text?: string;
    fullWidth?: boolean;
};

const ApproveBtn = (
    {
        onClick,
        loading = false,
        disabled = false,
        text = "موافقة",
        fullWidth = false,
    }: ApproveBtnProps) => {


    return (
        <ActionBtn
            type="button"
            text={text}
            onClick={onClick}
            loading={loading}
            disabled={disabled}
            variant="success"
            fullWidth={fullWidth} />
    );
};

export default ApproveBtn;