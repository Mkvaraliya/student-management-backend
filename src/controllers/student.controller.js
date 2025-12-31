import { z } from "zod";
import Student from "../models/student.model.js";
import sendResponse from "../utils/sendResponse.js";
import throwError from "../utils/throwError.js";
import addStudentSchema from "../validations/student.validation.js";


export const addStudent = async (req, res) => {
  const parsed = addStudentSchema.safeParse(req.body);

  if (!parsed.success) {
    throwError(400, parsed.error.errors[0].message);
  }

  const { name, rollNo } = parsed.data;

  const existingStudent = await Student.findOne({ rollNo });
  if (existingStudent) {
    throwError(409, "Student with this roll number already exists");
  }

  const student = await Student.create({
    name,
    rollNo,
  });

  sendResponse(res, 201, "Student added successfully", student);
};

export const getStudents = async (req, res) => {
  const students = await Student.find().sort({ createdAt: -1 });
  sendResponse(res, 200, "Students fetched successfully", students);
};


export const toggleAttendance = async (req, res) => {
  const student = await Student.findById(req.params.id);

  if (!student) {
    throwError(404, "Student not found");
  }

  student.isPresent = !student.isPresent;
  await student.save();

  sendResponse(res, 200, "Attendance updated", student);
};

export const deleteStudent = async (req, res) => {
  const student = await Student.findById(req.params.id);
  
  if (!student) {
    throwError(404, "Student not found");
  }
  
  await student.deleteOne();
  
  sendResponse(res, 200, "Student deleted successfully", null);
};