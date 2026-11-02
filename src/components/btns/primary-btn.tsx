import ActionBtn from "./action-btn";

type PrimaryBtnProps = {
    onClick: () => void;
    loading?: boolean;
    disabled?: boolean;
    text?: string;
    fullWidth?: boolean;
};

const PrimaryBtn = (
    {
        onClick,
        loading = false,
        disabled = false,
        text = "رئيسي",
        fullWidth = false,
    }: PrimaryBtnProps) => {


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

export default PrimaryBtn;