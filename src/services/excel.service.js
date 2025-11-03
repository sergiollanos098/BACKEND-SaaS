import XLSX from "xlsx";

const parseEmployees = async (buffer) => {
  const workbook = XLSX.read(buffer, { type: "buffer" });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const data = XLSX.utils.sheet_to_json(sheet, { defval: null });
  // map fields to Employee model
  // expected columns: first_name, last_name, email, base_salary, document_number, job_title, area, phone, hire_date
  return data.map(r => ({
    first_name: r.first_name || r.firstName || r["First Name"],
    last_name: r.last_name || r.lastName || r["Last Name"],
    email: r.email,
    base_salary: r.base_salary || r.salary || 0,
    document_number: r.document_number || r.documentNumber,
    job_title: r.job_title || r.jobTitle,
    area: r.area,
    phone: r.phone,
    hire_date: r.hire_date ? new Date(r.hire_date) : null
  }));
};

export default { parseEmployees };
