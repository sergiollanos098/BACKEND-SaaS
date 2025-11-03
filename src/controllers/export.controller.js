import { PayrollPeriod, PayrollItem, Employee } from "../models/index.js";
import { Parser } from "json2csv";

/** Export CSV para banco */
export const exportBank = async (req, res) => {
  const { periodId } = req.params;
  const items = await PayrollItem.findAll({ where: { payroll_period_id: periodId }, include: Employee });
  const rows = items.map(i => ({
    bank_code: i.employee?.bank_account ? "BCP" : "",
    account_number: i.employee?.bank_account,
    amount: i.net_pay,
    currency: "PEN",
    beneficiary_name: `${i.employee?.first_name} ${i.employee?.last_name}`,
    payroll_item_id: i.id
  }));
  const parser = new Parser();
  const csv = parser.parse(rows);
  res.header("Content-Type", "text/csv");
  res.attachment(`bank_export_${periodId}.csv`);
  res.send(csv);
};

/** PLAME / T-Registro: plantillas básicas (schema-changeable). Aquí pones la lógica de mapping requerido por SUNAT */
export const exportPlame = async (req, res) => {
  // placeholder: generar TXT/CSV con campos exactos para PLAME según especificación
  res.json({ message: "Export PLAME - implementa mapping a layout SUNAT según versión" });
};

export const exportAccounting = async (req, res) => {
  // resumen contable CSV
  res.json({ message: "Export contabilidad - implementa mapeo asientos" });
};
