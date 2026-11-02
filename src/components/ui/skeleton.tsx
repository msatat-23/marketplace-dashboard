import classes from "./skeleton.module.css";
import type { RegularSkeletonType } from "../../app/types/skeletonTypes";




const Skeleton = ({
    width,
    height,
    radius,
    children }: RegularSkeletonType) => {


    return <div
        className={classes.container}
        style={{
            width: width ?? "100%",
            height: height ?? "100%",
            borderRadius: radius ?? "4px"
        }} >
        {children}
    </div>
};
export default Skeleton;