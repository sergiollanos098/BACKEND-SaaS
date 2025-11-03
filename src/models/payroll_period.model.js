import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const PayrollPeriod = sequelize.define("payroll_period", {
  id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
  period_year: DataTypes.INTEGER,
  period_month: DataTypes.INTEGER,
  status: { type: DataTypes.STRING, defaultValue: "draft" } // draft, locked, closed
}, {
  tableName: "payroll_period"
});

export default PayrollPeriod;
