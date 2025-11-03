import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const AuditLog = sequelize.define("audit_log", {
  id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
  user_id: DataTypes.UUID,
  action: DataTypes.STRING,
  entity: DataTypes.STRING,
  entity_id: DataTypes.UUID,
  payload: DataTypes.JSONB
}, {
  tableName: "audit_log"
});

export default AuditLog;
