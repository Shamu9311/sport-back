import fs from 'node:fs';
const prev = JSON.parse(fs.readFileSync('after/simulations.json', 'utf8')).results;
const now = JSON.parse(fs.readFileSync('cierre-after/simulations.json', 'utf8')).results;
const key = (r) => `${r.consumption_timing}|${r.product_id}`;
let out = '';
for (const A of now) {
  const B = prev.find((x) => x.id === A.id);
  const ra = A.fallback?.recommendations || [], rb = B.fallback?.recommendations || [];
  const diffs = [];
  if (ra.map(key).join() !== rb.map(key).join()) diffs.push(`productos: ${rb.map(key)} → ${ra.map(key)}`);
  for (const r of ra) {
    const o = rb.find((x) => key(x) === key(r)); if (!o) continue;
    if (r.quantity !== o.quantity) diffs.push(`${r.product_name}: cantidad "${o.quantity}" → "${r.quantity}"`);
    if (r.interval_minutes !== o.interval_minutes) diffs.push(`${r.product_name}: interval ${o.interval_minutes} → ${r.interval_minutes}`);
    const ta = r.usage_plan?.timing_plan, tb = o.usage_plan?.timing_plan;
    if (JSON.stringify(ta?.reminders) !== JSON.stringify(tb?.reminders)) diffs.push(`${r.product_name}: avisos ${JSON.stringify(tb?.reminders?.map((m) => m.minute))} → ${JSON.stringify(ta?.reminders?.map((m) => m.minute))}`);
    if (JSON.stringify(ta?.window) !== JSON.stringify(tb?.window)) diffs.push(`${r.product_name}: ventana ${JSON.stringify(tb?.window)} → ${JSON.stringify(ta?.window)}`);
    if (JSON.stringify(ta?.operational_intake?.minute) !== JSON.stringify(tb?.operational_intake?.minute)) diffs.push(`${r.product_name}: minuto universal ${tb?.operational_intake?.minute} → ${ta?.operational_intake?.minute ?? 'ninguno'}; por estrategia ${JSON.stringify(ta?.operational_intakes_by_strategy?.map((x) => [x.strategy_id, x.minute]))}`);
    if (ta?.servings_max !== tb?.servings_max) diffs.push(`${r.product_name}: servings_max ${tb?.servings_max} → ${ta?.servings_max}`);
  }
  out += `- **${A.id}** ${A.name}: ${diffs.length ? diffs.join('; ') : 'sin cambios'}\n`;
}
fs.writeFileSync('comparacion-cierre.md', out); console.log(out);
