import DesktopOnlyCard from '@/components/shared/desktop-only-card';
import Skeleton from '../skeleton';
import classes from './table-skeleton.module.css';

const TableSkeleton = () => {
  const items = Array.from({ length: 3 });
  const cols = Array.from({ length: 8 });

  return (
    <DesktopOnlyCard>
      <div className={classes.tableWrapper}>
        <table className={classes.table}>
          <thead>
            <tr>
              {cols.map((_, colIndex) => (
                <th key={`head-${colIndex}`}>
                  <Skeleton width="100px" height="25px" radius="2px" />
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {items.map((_, rowIndex) => (
              <tr key={`row-${rowIndex}`}>
                {cols.map((_, colIndex) => (
                  <td key={`cell-${rowIndex}-${colIndex}`}>
                    <Skeleton width="100px" height="25px" radius="2px" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DesktopOnlyCard>
  );
};

export default TableSkeleton;
