import { Link, useLocation } from "react-router";
import styled from 'styled-components';
import { useGlobalData } from "../context/DataContext";
import { useEffect } from "react";
import axios from "axios";


const Navlinks = styled.header`
    
`
const Icons = styled.header`
    width: 150px;

`


const Navbar = () => {
    const location = useLocation();
    const { isLogin, setIsLogin } = useGlobalData();
    const paths = location.pathname.split("/").filter(Boolean);
    // console.log(paths);

    const logOut = async () => {
        try {
            const res = await axios.put("http://localhost:7000/api/auth/logout", { withCredentials: true });
            console.log(res);
            setIsLogin(false);
        } catch (error) {
            console.log(error);
        }      
    }

    useEffect(() => {
        
    }, [isLogin])


    return (
        <>
            <div className="container w100vw">
                <nav className="d-flex justify-content-between align-items-center w-100 py-3">

                    <div className="logo text-center">
                        <p className="fs-3 fw-bold">LOGO</p>
                    </div>
                    <div className="navlinks w-25">
                        <ul type="none" className="w-100 d-flex justify-content-between align-items-center text-uppercase">
                            <li><Link to='/' > Home </Link> </li>
                            <li><Link to='/aboutUs' >About Us </Link> </li>
                            <li><Link to='/shop' >Shop </Link> </li>
                            <li><Link to='/blog' >Blog </Link> </li>
                        </ul>
                    </div>
                    <Icons className="icons">
                        <ul type='none' className="w-100 d-flex justify-content-between align-items-center">

                            <li><Link><ion-icon name="search" className="fs-4 text-black visible"></ion-icon></Link></li>
                            {(isLogin) ? <li> <Link to={"/profile"}> <ion-icon name="person" className="fs-4 text-black visible"></ion-icon> </Link>
                                <Link to={"/"} onClick={logOut}><ion-icon name="log-out-outline" className="fs-4 text-black visible"></ion-icon> </Link>
                            </li> : <li> <Link to={"/login"}><ion-icon name="person" className="fs-4 text-black visible"></ion-icon></Link>
                            </li>}

                            <li><Link to={'/cart'}><ion-icon name="cart" className="fs-4 text-black visible"></ion-icon></Link>
                            </li>
                        </ul>
                    </Icons>
                </nav>
            </div>
            <div className="container d-flex">
                <Link to={'/'} >HOME</Link>

                {paths.map((path, index) => {

                    const route = "" + paths.slice(0, index + 1).join("/");
                    {/* console.log(route); */ }
                    return (
                        <div key={index} className="d-flex justify-content-around">
                            <div className="mx-2">
                                {">>"}
                            </div>
                            <Link to={route} className="text-uppercase">{path}</Link>
                        </div>
                    )
                })}
            </div>
        </>
    )
}

export default Navbar;