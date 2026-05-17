import Skeleton from "../skeleton";
import classes from "./table-skeleton.module.css";



const TableSkeleton = () => {

    const items = Array.from({ length: 3 }, (_, index) => index);
    const cols = Array.from({ length: 10 }, (_, index) => index);


    return <div className={classes.tableWrapper}>
        <table className={classes.table}>
            <thead>
                <tr>
                    {
                        cols.map((_, index) =>
                            <th key={index}>
                                <Skeleton
                                    width="100px"
                                    height="25px"
                                    radius="2px" />
                            </th>)
                    }
                </tr>
            </thead>

            <tbody>
                {
                    items.map((_, index) =>
                    (<tr key={index} className={classes.row}>
                        {
                            cols.map((_, index) =>
                                <th key={index}>
                                    <Skeleton
                                        width="100px"
                                        height="25px"
                                        radius="2px" />
                                </th>)
                        }
                    </tr>))
                }
            </tbody>
        </table>
    </div>

};
export default TableSkeleton;