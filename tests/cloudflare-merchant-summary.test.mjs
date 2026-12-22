import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { handleMerchantRequest } from "../cloudflare-store.mjs";

test("merchant views count imported records without scanning merchants", async () => {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(readFileSync(new URL("../migrations/0001_initial.sql", import.meta.url), "utf8"));
  sqlite.exec(`
    INSERT INTO industries VALUES ('a', '汽修', '2026-10-01'), ('b', '美容', '2026-10-01');
    INSERT INTO imports VALUES
      ('1', 'a.xlsx', '山东省', '济南市', 'a', '汽修', 3, 2, 1, 0, '2026-10-01'),
      ('2', 'b.xlsx', '山东省', '济南市', 'b', '美容', 1, 1, 0, 0, '2026-10-01'),
      ('3', 'empty.xlsx', '山东省', '青岛市', 'a', '汽修', 1, 0, 1, 0, '2026-10-01');
  `);
  const prepare = (sql) => {
    const statement = sqlite.prepare(sql);
    const run = (...params) => ({
      first: async (column) => {
        const row = statement.get(...params);
        return column ? row?.[column] : row;
      },
      all: async () => ({ results: statement.all(...params) })
    });
    return { ...run(), bind: (...params) => run(...params) };
  };
  const env = { APP_DB: {
    prepare,
    batch: async (statements) => Promise.all(statements.map((statement) => statement.all()))
  } };
  const call = (path) => handleMerchantRequest(env, {
    path, method: "GET", user: { role: "admin" }, now: () => "2026-11-02"
  });

  const { data: overview } = await call("/api/merchant/overview");
  assert.deepEqual([overview.totalRecords, overview.totalCities, overview.totalIndustries, overview.totalImports], [3, 1, 2, 3]);
  assert.deepEqual(overview.breakdown.map((row) => [row.industryName, row.recordCount]), [["汽修", 2], ["美容", 1]]);
  const { data: options } = await call("/api/merchant/options");
  assert.deepEqual(options.locations, [{ province: "山东省", city: "济南市" }]);
  assert.deepEqual(options.industries.map((row) => row.recordCount), [2, 1]);

  sqlite.exec("DELETE FROM imports WHERE id = '1'");
  const { data: afterDelete } = await call("/api/merchant/overview");
  assert.equal(afterDelete.totalRecords, 1);
  assert.deepEqual(afterDelete.breakdown.map((row) => row.industryName), ["美容"]);
  sqlite.close();
});
