import { Router } from "express";
import getMe from "../controllers/authControllers/verifyUser.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import signUp from "../controllers/authControllers/signUp.js";
import login from "../controllers/authControllers/login.js";
import logOut from "../controllers/authControllers/logOut.js";
import verifyUser from "../controllers/authControllers/verifyUser.js";


const router = Router();

router.post('/signUp', signUp);
router.put('/login', login);
router.put('/logout', logOut);
router.get('/me', verifyUser)

export default router;