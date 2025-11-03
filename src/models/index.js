import { sequelize } from "../config/database.js";
import User from "./user.model.js";
import Employee from "./employee.model.js";
import PayrollPeriod from "./payroll_period.model.js";
import PayrollItem from "./payroll_item.model.js";
import LegalRule from "./legal_rule.model.js";
import AuditLog from "./audit_log.model.js";

// Relaciones (simplas, puedes expandir)
PayrollPeriod.hasMany(PayrollItem, { foreignKey: "payroll_period_id" });
PayrollItem.belongsTo(PayrollPeriod, { foreignKey: "payroll_period_id" });

Employee.hasMany(PayrollItem, { foreignKey: "employee_id" });
PayrollItem.belongsTo(Employee, { foreignKey: "employee_id" });

User.hasMany(AuditLog, { foreignKey: "user_id" });

export {
  sequelize,
  User,
  Employee,
  PayrollPeriod,
  PayrollItem,
  LegalRule,
  AuditLog
};
