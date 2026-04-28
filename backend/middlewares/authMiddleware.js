import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;
    console.log(token);

    if (!token) return res.status(401).json({ msg: "token is not provided" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRETE_KEY);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ msg: "invalid or expired token", error: error.message });
    }
    
}

export default authMiddleware;