import mongoose from "mongoose";

const userSchema = mongoose.Schema(
    {
        fname: {
            type: String,
            required: true,
        },
        lname: {
            type: String,
            required: true
        },
        dob: {
            type: Date,
            required: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },
        password_hash: {
            type: String,
            required: true,
        },
        mobile_number: {
            type: Number,
            required: true,
        },
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user",
        },
        address: {
            type: String
        },
        profile_picture: {
            type: String, // URL
            default: null,
        },
        date_joined: {
            type: Date,
            default: Date.now,
        },
        last_login: {
            type: Date,
            default: null,
        },
        status: {
            type: String,
            enum: ["active", "inactive", "banned"],
            default: "active",
        },
    },
    {
        timestamps: true, 
    }
);

const User = mongoose.model('User', userSchema);

export default User;
