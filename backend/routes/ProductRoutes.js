import { Router } from "express";
import getProducts from "../controllers/productControllers/getProducts.js";
import getSingleProduct from "../controllers/productControllers/getSingleProduct.js";


const router = Router();

router.get('/products', getProducts);
router.get('/product/:id', getSingleProduct);


export default router;