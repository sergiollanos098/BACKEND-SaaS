import express from "express";
import { createPeriod, computePeriod, getItems } from "../controllers/payroll.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { permit } from "../middlewares/roles.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, permit("admin", "hr"), createPeriod);
router.put("/:id/compute", authMiddleware, permit("admin", "hr"), computePeriod);
router.get("/:id/items", authMiddleware, permit("admin", "hr", "accounting"), getItems);

export default router;
