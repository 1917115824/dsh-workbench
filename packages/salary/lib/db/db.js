/** 工资域数据层：pay_date 存 YYYY-MM-DD，金额 REAL 两位小数；软删除 + rev。 */
import { MONEY_FIELDS } from "../domain/model.js";
import { defineTable, ensureTable } from "../../lib/backend/schema.js";

let clock = () => Date.now();
export function bindClock(fn) { clock = typeof fn === "function" ? fn : () => Date.now(); }
export function now() { return clock(); }
export function newId(prefix) { return prefix + "_" + now().toString(36) + Math.random().toString(36).slice(2, 8); }

export const MONEY_COLUMNS = MONEY_FIELDS.map((f) => f.column);

const SALARY_TABLE = defineTable({
  name: "salary_record",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "pay_date", type: "TEXT", notNull: true },
    { name: "income_period", type: "TEXT" },
    { name: "cycle", type: "TEXT", notNull: true, default: "monthly" },
    { name: "employment_type", type: "TEXT" },
  ]
    .concat(
      MONEY_FIELDS.map(function (field) {
        return { name: field.column, type: "REAL", notNull: true, default: 0 };
      }),
    )
    .concat([
      { name: "note", type: "TEXT", notNull: true, default: "" },
      { name: "created_at", type: "INTEGER", notNull: true },
      { name: "updated_at", type: "INTEGER", notNull: true },
      { name: "deleted_at", type: "INTEGER" },
      { name: "rev", type: "INTEGER", notNull: true, default: 1 },
    ]),
  indexes: [
    "CREATE INDEX IF NOT EXISTS idx_salary_pay_date ON salary_record(pay_date)",
    "CREATE INDEX IF NOT EXISTS idx_salary_deleted ON salary_record(deleted_at)",
    "CREATE INDEX IF NOT EXISTS idx_salary_income_period ON salary_record(income_period)",
  ],
});

/** 声明式表结构：建表、补列、索引都由此展开，供结构审计读取。 */
export const SCHEMA_TABLES = [SALARY_TABLE];

export function ensureSchema(db) {
  for (const table of SCHEMA_TABLES) ensureTable(db, table);
}

export function salaryRow(r) {
  if (!r) return null;
  const out = { id: r.id, payDate: r.pay_date, incomePeriod: r.income_period ?? null, cycle: r.cycle, employmentType: r.employment_type ?? null };
  for (const field of MONEY_FIELDS) out[field.key] = Number(r[field.column]) || 0;
  out.note = r.note || "";
  out.createdAt = r.created_at;
  out.updatedAt = r.updated_at;
  out.rev = r.rev;
  return out;
}

export const COLUMNS = ["id", "pay_date", "income_period", "cycle", "employment_type", ...MONEY_COLUMNS, "note", "created_at", "updated_at", "rev"];
