import { PayrollPeriod, PayrollItem } from "../models/index.js";
import PayrollService from "../services/payroll.service.js";

export const createPeriod = async (req, res) => {
  const { period_year, period_month } = req.body;
  const p = await PayrollPeriod.create({ period_year, period_month, status: "draft" });
  res.status(201).json(p);
};

export const computePeriod = async (req, res) => {
  const { id } = req.params;
  try {
    const items = await PayrollService.computePayrollForPeriod(id);
    await PayrollPeriod.update({ status: "locked" }, { where: { id } });
    res.json({ computed: items.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getItems = async (req, res) => {
  const { id } = req.params; // period id
  const items = await PayrollItem.findAll({ where: { payroll_period_id: id } });
  res.json(items);
};
