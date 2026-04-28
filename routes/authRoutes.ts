import express from "express";
import * as authController from "../Controllers/authController";
import verifyJWT from "../middleware/JWT";
import { getMe } from "../Controllers/authController";
const router = express.Router();


router.route("/register").post(authController.register);
router.route("/login").post(authController.login);
router.route("/refresh").get(authController.refresh);
router.get('/me', verifyJWT, getMe);
router.route("/logout").get(authController.logout);

export default router;