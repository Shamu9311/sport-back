import fs from 'node:fs';
const b = JSON.parse(fs.readFileSync('before/simulations.json','utf8')).results;
const a = JSON.parse(fs.readFileSync('after/simulations.json','utf8')).results;
const recs = (s) => (s.fallback?.recommendations || []).map((r) => {
  const tp = r.usage_plan?.timing_plan;
  const t = tp ? `${tp.mode}${tp.intakes?.length ? ' min ' + tp.intakes.map((x) => x.minute ?? `${x.window.from_minute}-${x.window.to_minute}`).join('/') : ''}${tp.window && tp.mode==='window' ? ` ventana ${tp.window.from_minute}-${tp.window.to_minute}` : ''} avisos=${(tp.reminders||[]).length}` : '';
  return `${r.consumption_timing}: ${r.product_name} [${r.quantity ?? ''}] int=${r.interval_minutes ?? '—'}${r.optional ? ' (opcional)' : ''}${t ? ' · ' + t : ''}`;
});
const om = (s) => (s.fallback?.omittedPhases || []).filter((o) => o.timing === 'durante').map((o) => o.reason).join(' ');
let out = '';
for (let i = 0; i < a.length; i++) {
  const A = a[i], B = b.find((x) => x.id === A.id);
  out += `### ${A.id} — ${A.name} (${A.training.durationMin} min, ${A.training.intensity}, ${A.training.sport_type})\n`;
  out += `Comprobación: ${A.check}\n\nAntes:\n${recs(B).map((x) => '- ' + x).join('\n') || '- (sin recomendaciones)'}\n`;
  if (om(B)) out += `- durante omitido: ${om(B)}\n`;
  out += `\nDespués:\n${recs(A).map((x) => '- ' + x).join('\n') || '- (sin recomendaciones)'}\n`;
  if (om(A)) out += `- durante omitido: ${om(A)}\n`;
  out += '\n';
}
fs.writeFileSync('comparacion-15-escenarios.md', out);
console.log(out);
