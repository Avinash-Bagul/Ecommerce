import User from "../../models/UserModel.js";
import jwt from 'jsonwebtoken';
import bcrypt from "bcryptjs";

const loginService = async (email, password) => {

    if (!email || !password) {
        throw new Error("Invalid_credential");
    }

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
        throw new Error("USER_NOT_FOUND");
    }

    const ismatch = await bcrypt.compare(password, existingUser.password_hash);

    if (!ismatch) {
        throw new Error("INVALID_CREDIATIALS");
    }

    existingUser.last_login = new Date();
    existingUser.save();

    const token = jwt.sign(
        { id: existingUser._id, role: existingUser.role },
        process.env.JWT_SECRETE_KEY,
        { expiresIn: '1d' }
    )


    return token

}

export default loginService;