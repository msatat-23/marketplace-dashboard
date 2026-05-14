import type { RegularSkeletonType } from "../../app/types/skeletonTypes";
import classes from "./skeleton.module.css";





const Skeleton = ({
    width,
    height,
    radius,
    children }: RegularSkeletonType) => {


    return <div
        className={classes.container}
        style={{
            width: width,
            height: height,
            borderRadius: radius
        }} >
        {children}
    </div>
};
export default Skeleton;