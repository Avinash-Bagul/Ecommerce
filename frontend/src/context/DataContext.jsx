import axios from "axios";
import { Children, createContext, useContext, useEffect, useState } from "react";


const DataContext = createContext([]);


const DataProvider = ({ children }) => {

    const [isLogin, setIsLogin] = useState(false);

    useEffect(() => {
        const checkLogin = async () => {
            try {
                await axios.get(
                    "http://localhost:7000/api/auth/me",
                    { withCredentials: true } // ⭐ VERY IMPORTANT
                );

                setIsLogin(true);

            } catch (error) {
                setIsLogin(false);
            }
        };

        checkLogin();
    }, []);

    useEffect(() => {
        console.log(isLogin);
    }, [isLogin])

    return <DataContext.Provider value={{ isLogin,setIsLogin }} >{children}</DataContext.Provider>
}


const useGlobalData = () => {
    return useContext(DataContext);
}

export { DataContext, DataProvider, useGlobalData };