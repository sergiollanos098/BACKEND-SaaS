import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const LegalRule = sequelize.define("legal_rule", {
  id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
  code: DataTypes.STRING,
  effective_from: DataTypes.DATEONLY,
  effective_to: DataTypes.DATEONLY,
  value: DataTypes.JSONB,
  source: DataTypes.STRING
}, {
  tableName: "legal_rule"
});

export default LegalRule;
