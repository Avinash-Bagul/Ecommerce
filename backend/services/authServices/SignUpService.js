import User from "../../models/UserModel.js";
import bcrypt from "bcryptjs";

const signUpService = async (fname, lname, dob, email, password, mobile_number, role) => {

    console.log(fname, lname, dob, email, password, mobile_number, role);

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
        fname,
        lname,
        dob,
        email,
        password_hash: hashedPassword,
        mobile_number,
        role,
        date_joined: new Date(),
        status: 'active'
    });

    console.log(newUser);
    await newUser.save();

    return newUser;
}

export default signUpService;