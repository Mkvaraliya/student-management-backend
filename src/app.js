import express from "express";
import cors from "cors";
import errorHandler from "./middlewares/error.middleware.js";
import studentRoutes from "./routes/student.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/students", studentRoutes);
app.use("/api/auth", authRoutes);

app.get("/healt", (req, res) => {
    res.send("Server is healthy");
});

app.use(errorHandler);

export default app;