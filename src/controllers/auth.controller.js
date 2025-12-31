import sendResponse from "../utils/sendResponse.js";
import throwError from "../utils/throwError.js";

export const loginTeacher = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    throwError(400, "Username and password are required");
  }

  if (username !== "teacher" || password !== "teacher123") {
    throwError(401, "Invalid credentials");
  }

  sendResponse(res, 200, "Login successful");
};
