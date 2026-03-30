import { Router } from "express";
import { createCart, addProduct } from "../controllers/carts.controller.js";

const router = Router();

router.post("/", createCart);
router.post("/:cid/product/:pid", addProduct);

export default router;