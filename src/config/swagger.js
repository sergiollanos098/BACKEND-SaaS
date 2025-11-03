// swagger.js
import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "SaaS Planillas y Cumplimiento Tributario - API",
      version: "1.0.0",
      description:
        "Documentación de la API para gestión de empleados, planillas, aportes y reportes.",
    },
    servers: [
      {
        url: "http://localhost:4000/api",
      },
    ],
  },
  apis: ["./src/routes/*.js"], // Aquí se ubican los comentarios JSDoc de tus endpoints
};

const swaggerSpec = swaggerJSDoc(options);

export const swaggerDocs = (app) => {
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};
