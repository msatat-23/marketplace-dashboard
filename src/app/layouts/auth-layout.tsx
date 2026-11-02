import { ROUTES } from '../constants/routesPaths';
import { isAuthenticated } from '../guards/authGuard';
import classes from './auth-layout.module.css';
import { Navigate, Outlet } from 'react-router';

export default function AuthLayout() {
  if (isAuthenticated()) {
    return <Navigate to={ROUTES.HOME} replace={true} />;
  }

  return (
    <div className={classes.authLayout}>
      <Outlet />
      <div className={classes.credentials}>
        <span>phone: 0940349764</span>
        <span>password: 12345678</span>
      </div>
    </div>
  );
}
