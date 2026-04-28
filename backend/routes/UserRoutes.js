import { Router } from "express";
import getProfile from "../controllers/UserControllers/getProfile.js";
import updateProfile from "../controllers/UserControllers/updateProfile.js";
import authMiddleware from "../middlewares/authMiddleware.js";


const router = Router();

router.get('/profile/:id',authMiddleware, getProfile);
router.put('/profile/:id',authMiddleware, updateProfile);


export default router;
