import { Router } from "express";
import { addToCart, getCartProducts, removeAllFromCart, updateQuantity } from "../controlers/cart.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/", protectRoute, getCartProducts);
router.post("/", protectRoute, addToCart);
router.post("/", protectRoute, removeAllFromCart);
router.delete("/:id", protectRoute, updateQuantity);


export default router;