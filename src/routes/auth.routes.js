import { Router } from "express";
import {
  login,
  current,
  recoverPassword,
  resetPassword
} from "../controllers/auth.controller.js";

import { auth } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/login", login);
router.get("/current", auth, current);

// RESET PASSWORD
router.post("/recover", recoverPassword);
router.post("/reset", resetPassword);

export default router;