import app from "./app.js";
import dotenv from "dotenv";
dotenv.config();
import { connectDB, sequelize } from "./config/database.js";
import { sequelize as seq } from "./config/database.js";
import * as models from "./models/index.js";

const PORT = process.env.PORT || 4000;

const start = async () => {
  await connectDB();
  // sincroniza modelos con esquema (cuidado en prod)
  await seq.sync({ alter: true }); // en producción usa migraciones
  app.listen(PORT, () => console.log(`🚀 Server listening on http://localhost:${PORT}`));
};

start();
