import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import employeeRoutes from "./routes/employee.routes.js";
import payrollRoutes from "./routes/payroll.routes.js";
import exportRoutes from "./routes/export.routes.js";
import reportRoutes from "./routes/report.routes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/payroll", payrollRoutes);
app.use("/api/export", exportRoutes);
app.use("/api/reports", reportRoutes);

app.get("/", (req, res) => res.send("API Planillas funcionando ✅"));

export default app;
