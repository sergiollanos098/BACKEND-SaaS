import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Employee = sequelize.define("employee", {
  id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
  document_type: DataTypes.STRING,
  document_number: DataTypes.STRING,
  first_name: DataTypes.STRING,
  last_name: DataTypes.STRING,
  email: DataTypes.STRING,
  phone: DataTypes.STRING,
  hire_date: DataTypes.DATEONLY,
  termination_date: DataTypes.DATEONLY,
  job_title: DataTypes.STRING,
  area: DataTypes.STRING,
  base_salary: DataTypes.DECIMAL(12,2),
  bank_account: DataTypes.STRING,
  active: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
  tableName: "employee"
});

export default Employee;
