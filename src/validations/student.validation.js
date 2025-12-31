import { z } from "zod"; 

const addStudentSchema = z.object({
  name: z.string().min(1, "Name is required"),
  rollNo: z.string().min(1, "Roll No is required"),
});

export default addStudentSchema;