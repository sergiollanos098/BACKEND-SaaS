import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const PayrollItem = sequelize.define("payroll_item", {
  id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
  payroll_period_id: { type: DataTypes.UUID },
  employee_id: { type: DataTypes.UUID },
  base_salary: DataTypes.DECIMAL(12,2),
  extras: DataTypes.DECIMAL(12,2),
  bonuses: DataTypes.DECIMAL(12,2),
  discounts: DataTypes.DECIMAL(12,2),
  afp_contrib: DataTypes.DECIMAL(12,2),
  onp_contrib: DataTypes.DECIMAL(12,2),
  essalud_contrib: DataTypes.DECIMAL(12,2),
  taxes: DataTypes.DECIMAL(12,2),
  net_pay: DataTypes.DECIMAL(12,2),
  adjustments: DataTypes.JSONB
}, {
  tableName: "payroll_item"
});

export default PayrollItem;
