

const logOut = (req, res) => {

    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
    })

    res.status(200).json({msg: "LogOut successfully"});
}

export default logOut;