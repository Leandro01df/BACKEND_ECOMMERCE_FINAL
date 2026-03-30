import { Router } from "express";
import { purchase } from "../controllers/tickets.controller.js";
import { auth } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/:cid/purchase", auth, purchase);

export default router;