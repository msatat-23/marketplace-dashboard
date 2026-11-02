import CancelBtn from "./cancelBtn";
import { useNavigate } from "react-router";


type GetBackBtnProps = {
    path?: string;
};

const GetBackBtn = ({ path }: GetBackBtnProps) => {

    const navigate = useNavigate();


    const onBack = () => {
        if (path) {
            navigate(path);
        }
        else {
            navigate(-1);
        }
    };



    return (
        <div style={{ width: "100%" }}>
            <CancelBtn
                onClose={onBack}
                loading={false}
                title="رجوع" />
        </div>
    );
};

export default GetBackBtn;
