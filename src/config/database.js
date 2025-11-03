import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const {
  DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, DB_DIALECT, DB_SCHEMA
} = process.env;

export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: DB_DIALECT || "postgres",
  logging: false,
  define: {
    schema: DB_SCHEMA || "public",
    timestamps: true,
    underscored: true
  },
  dialectOptions: {
    // para configuraciones especiales si las necesitas
  }
});

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Conectado a DB", DB_NAME, "schema:", process.env.DB_SCHEMA || "public");
  } catch (err) {
    console.error("❌ Error DB:", err);
    process.exit(1);
  }
};

