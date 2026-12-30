import { Navigate, Outlet } from "react-router-dom";

const ProtectRoutes = ({children ,user, redirectTo="/login"}) => {

if(!user) {
    return <Navigate to={redirectTo}/>
  }
    return children ? children: <Outlet />;

}

export default ProtectRoutes;