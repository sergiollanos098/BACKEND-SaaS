import { Employee, PayrollItem, PayrollPeriod, LegalRule } from "../models/index.js";
import { Op } from "sequelize";

/**
 * applyRules: obtiene reglas vigentes para la fecha del periodo (primer día)
 */
const getRulesForDate = async (date) => {
  const rules = await LegalRule.findAll({
    where: {
      effective_from: { [Op.lte]: date },
      [Op.or]: [{ effective_to: null }, { effective_to: { [Op.gte]: date } }]
    }
  });
  const map = {};
  for (const r of rules) map[r.code] = r.value;
  return map;
};

/**
 * calcula planilla para un periodo (year, month)
 */
export const computePayrollForPeriod = async (periodId) => {
  const period = await PayrollPeriod.findByPk(periodId);
  if (!period) throw new Error("Periodo no existe");
  const date = new Date(period.period_year, period.period_month - 1, 1);
  const rules = await getRulesForDate(date);

  const employees = await Employee.findAll({ where: { active: true } });

  const results = [];
  for (const emp of employees) {
    const base = parseFloat(emp.base_salary || 0);
    // ejemplo simple:
    const extras = 0; // placeholder: calcula horas extras si hay registros
    const bonuses = 0;
    const discounts = 0;

    // aplica reglas: ejemplo para AFP y ESSALUD (las reglas deben estar en JSON en legal_rule.value)
    const afpRate = (rules["AFP_RATE"] && rules["AFP_RATE"].percentage) ? parseFloat(rules["AFP_RATE"].percentage) : 0;
    const onpRate = (rules["ONP_RATE"] && rules["ONP_RATE"].percentage) ? parseFloat(rules["ONP_RATE"].percentage) : 0;
    const essaludRate = (rules["ESSALUD_RATE"] && rules["ESSALUD_RATE"].percentage) ? parseFloat(rules["ESSALUD_RATE"].percentage) : 0;

    // suponer régimen: si tiene afpRate > 0 se calcula AFP, si onpRate > 0 se calcula ONP
    let afp_contrib = 0;
    let onp_contrib = 0;
    if (afpRate > 0) afp_contrib = (base * afpRate) / 100;
    else if (onpRate > 0) onp_contrib = (base * onpRate) / 100;

    const essalud_contrib = (base * essaludRate) / 100;

    // impuestos (placeholder)
    const taxes = 0;

    const net = base + extras + bonuses - discounts - afp_contrib - onp_contrib - essalud_contrib - taxes;

    const item = await PayrollItem.create({
      payroll_period_id: period.id,
      employee_id: emp.id,
      base_salary: base,
      extras,
      bonuses,
      discounts,
      afp_contrib,
      onp_contrib,
      essalud_contrib,
      taxes,
      net_pay: net
    });

    results.push(item);
  }
  return results;
};

export default { computePayrollForPeriod };
