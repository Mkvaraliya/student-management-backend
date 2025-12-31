import express from "express";
import {
  addStudent,
  getStudents,
  toggleAttendance,
  deleteStudent,
} from "../controllers/student.controller.js";
import asyncHandler from "../middlewares/asyncHandler.js";

const router = express.Router();

router.post("/", asyncHandler(addStudent));
router.get("/", asyncHandler(getStudents));
router.put("/:id/attendance", asyncHandler(toggleAttendance));
router.delete("/:id", asyncHandler(deleteStudent));


export default router;
