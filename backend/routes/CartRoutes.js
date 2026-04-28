import { Router } from "express";
import { additem, deleteCart, getCart, updateCart } from "../controllers/CartController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

router.get('/', authMiddleware,getCart);
router.post('/add/:id', authMiddleware,additem);
router.put('/updateCart/:id', authMiddleware,updateCart);
router.delete('/delete/:id',authMiddleware, deleteCart);

export default router;