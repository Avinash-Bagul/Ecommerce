import { Navigate } from "react-router-dom";
import { useGlobalData } from "../context/DataContext";

const ProtectedRoute = ({ children }) => {

    const { isLogin } = useGlobalData();
    console.log(isLogin);

    if (!isLogin) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
