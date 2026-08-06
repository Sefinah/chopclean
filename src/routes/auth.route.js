import { Router } from "express";
import { signup } from "../controllers/signup.controller.js";
import { signin } from "../controllers/signin.controller.js";

const router = Router()

router.post("/user/signup", signup)
router.post("/user/signin", signin)

export default router