import { Employee, AuditLog } from "../models/index.js";
import ExcelService from "../services/excel.service.js";

export const getAll = async (req, res) => {
  const list = await Employee.findAll();
  res.json(list);
};

export const getOne = async (req, res) => {
  const e = await Employee.findByPk(req.params.id);
  if (!e) return res.status(404).json({ message: "No encontrado" });
  res.json(e);
};

export const create = async (req, res) => {
  try {
    const emp = await Employee.create(req.body);
    await AuditLog.create({ user_id: req.user?.id, action: "create", entity: "employee", entity_id: emp.id, payload: emp.toJSON() });
    res.status(201).json(emp);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const update = async (req, res) => {
  const emp = await Employee.findByPk(req.params.id);
  if (!emp) return res.status(404).json({ message: "No encontrado" });
  await emp.update(req.body);
  await AuditLog.create({ user_id: req.user?.id, action: "update", entity: "employee", entity_id: emp.id, payload: req.body });
  res.json(emp);
};

export const remove = async (req, res) => {
  const emp = await Employee.findByPk(req.params.id);
  if (!emp) return res.status(404).json({ message: "No encontrado" });
  // soft delete: marcar inactive
  await emp.update({ active: false, termination_date: new Date() });
  await AuditLog.create({ user_id: req.user?.id, action: "deactivate", entity: "employee", entity_id: emp.id, payload: {} });
  res.json({ message: "Empleado dado de baja" });
};

// Import Excel (multipart/form-data, file field 'file')
export const importExcel = async (req, res) => {
  try {
    const rows = await ExcelService.parseEmployees(req.file.buffer);
    const created = [];
    for (const r of rows) {
      const emp = await Employee.create(r);
      created.push(emp);
    }
    res.json({ created: created.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Legacy/route-friendly named exports (aliases)
// Routes expect names like getEmployees, createEmployee, etc.
export { getAll as getEmployees, getOne as getEmployeeById, create as createEmployee, update as updateEmployee, remove as deleteEmployee, importExcel as importEmployees };
