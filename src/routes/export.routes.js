import express from "express";
import { exportBank, exportPlame, exportAccounting } from "../controllers/export.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { permit } from "../middlewares/roles.middleware.js";
const router = express.Router();

router.get("/bank/:periodId", authMiddleware, permit("admin","hr","accounting"), exportBank);
router.get("/plame/:periodId", authMiddleware, permit("admin","hr","accounting"), exportPlame);
router.get("/accounting/:periodId", authMiddleware, permit("admin","hr","accounting"), exportAccounting);

export default router;
