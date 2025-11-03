import { Employee, PayrollItem } from "../models/index.js";
import { sequelize } from "../config/database.js";

export const costReport = async (req, res) => {
  const [results] = await sequelize.query(
    `SELECT e.area, SUM(pi.net_pay::numeric) as total
     FROM ${sequelize.options.define.schema}."payroll_item" pi
     JOIN ${sequelize.options.define.schema}."employee" e ON e.id = pi.employee_id
     GROUP BY e.area`
  );
  res.json(results);
};

export const absenteeismReport = async (req, res) => {
  // placeholder: necesitas registrar ausencias en modelo aparte
  res.json({ message: "Implementar registro de asistencia/ausentismo" });
};
