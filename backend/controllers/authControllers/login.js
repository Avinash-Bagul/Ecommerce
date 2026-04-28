import User from "../../models/UserModel.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import loginService from "../../services/authServices/loginService.js";
import Product from "../../models/ProductModel.js";

const login = async (req, res) => {
    const { email, password } = req.body;

    try {

        const loginUser = await loginService(email, password);
        console.log(loginUser);

         res.cookie("token", loginUser, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 1000, // 60 minutes
        });

        return res.status(200).json({ msg: "Authentication successfull", loginUser });

    } catch (error) {
        // console.log(error.message);
        if (error.message === "INVALID_CREDIATIALS") {
            return res.status(400).json({ msg: "invalid credentials" })
        }

        if (error.message === "USER_NOT_FOUND") {
            return res.status(404).json({ msg: "User not found" });
        }

        return res.status(500).json({ msg: "Server Error", error: error.message });
    }
}

export default login;