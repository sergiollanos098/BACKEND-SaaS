import express from "express";
import { costReport, absenteeismReport } from "../controllers/report.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { permit } from "../middlewares/roles.middleware.js";

const router = express.Router();
router.get("/cost", authMiddleware, permit("admin","hr","accounting"), costReport);
router.get("/absenteeism", authMiddleware, permit("admin","hr"), absenteeismReport);

export default router;
