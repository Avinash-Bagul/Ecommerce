

const verifyUser = (req, res) => {
    res.status(200).json({
        msg: "User verified",
        user: req.user
    });
}

export default verifyUser;