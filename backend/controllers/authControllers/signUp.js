import mongoose from "mongoose";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import signUpService from "../../services/authServices/SignUpService.js";


const signUp = async (req, res) => {
    console.log(req.body);

    const { fname, lname, dob, email, password, mobile_number, role } = req.body;

    try {

        const user = await signUpService(fname, lname, dob, email, password, mobile_number, role);

        return res.status(201).json({ msg: "User SignUp successfully" });

    } catch (error) {
        if (error.message === "User already exists") {
            return res.status(409).json({ msg: "User already exists" });
        }
        console.log(error);
        return res.status(500).json({ msg: "Server Error", error });
    }

}

export default signUp;