import express from "express";
import { loginTeacher } from "../controllers/auth.controller.js";
import asyncHandler from "../middlewares/asyncHandler.js";

const router = express.Router();

router.post("/login", asyncHandler(loginTeacher));

export default router;
