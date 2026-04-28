import styled from "styled-components";
import { useFormik } from 'formik';
import axios from "axios";
import { useNavigate } from "react-router";
import { useGlobalData } from "../context/DataContext";

const LoginStyle = styled.header`
    input{
        margin: 20px 0 10px 0;
        width: 400px;
    }
    button{
        width: 100px;
        background-color: black;
        height: 40px;
    }
`

const loginValues = {
    email: "",
    password: ""
}

const Login = () => {
    const navigate = useNavigate();
    const { isLogin, setIsLogin } = useGlobalData();
    const { values, errors, handleChange, handleSubmit } = useFormik({
        initialValues: loginValues,
        onSubmit: async (values) => {
            try {

                const res = await axios.put("http://localhost:7000/api/auth/login", values, { withCredentials: true });
                // console.log(res);
                // localStorage.setItem("token", res.data.loginUser);
                setIsLogin(true)
                navigate('/')
            } catch (error) {
                console.log(error.response.data.msg);
                alert(error.response.data.msg)
            }
        }
    })

    return (
        <>
            <LoginStyle className="container d-flex flex-column justify-content-center align-items-center">
                <h1>Login</h1>
                <div className="box w-50 text-center border p-5">
                    <div>
                        <p className="fs-3 text-capitalize">Using your social account</p>
                    </div>
                    <hr />
                    <div className="d-flex flex-column justify-content-center align-items-center my-4">

                        <div className="options w-25 d-flex justify-content-evenly align-items-center mb-4">
                            <ion-icon name="logo-google" className="fs-3 text-dark"></ion-icon>
                            <ion-icon name="logo-facebook" className="fs-3 text-dark"></ion-icon>
                        </div>
                        <p>SIGNING UP WITH SOCIAL IS SUPER QUICK. NO EXTRA PASSWORDS TO
                            REMEMBER - NO BRAIN FAIL.</p>
                    </div>
                    <hr />
                    <form className="d-flex flex-column justify-content-evenly align-items-center" onSubmit={handleSubmit}>
                        <p className="fs-3">Using your Email</p>
                        <input type="email" id="email" name="email" value={values.email} onChange={handleChange} />
                        <input type="password" id="password" name="password" value={values.password} onChange={handleChange} />
                        <a href="/">Forgot Your Password</a>
                        <button type="submit" className="mt-2 text-light">Login</button>
                    </form>

                </div>
            </LoginStyle>
        </>
    )
}

export default Login;