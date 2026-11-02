#!/usr/bin/env node
// Read-only study status. Runs at session start (see .claude/settings.json) and at the end of /daily-session.
const fs = require('fs');
const path = require('path');

const root = process.env.CLAUDE_PROJECT_DIR || path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r\n/g, '\n');
const ls = (p) => (fs.existsSync(path.join(root, p)) ? fs.readdirSync(path.join(root, p)) : []);

const today = new Date().toLocaleDateString('en-CA');
const daysSince = (d) => Math.round((Date.parse(today) - Date.parse(d)) / 86400000);

const issues = [];
const problems = { Easy: 0, Medium: 0, Hard: 0 };
let latest = null;

for (const plan of ls('study-plans')) {
  const file = `study-plans/${plan}/progress.md`;
  if (!fs.existsSync(path.join(root, file))) continue;
  const text = read(file);

  for (const line of text.split('\n')) {
    const m = line.match(/\|\s*(Easy|Medium|Med|Hard)\s*\|/);
    if (m && !/^\|\s*warm/i.test(line)) problems[m[1] === 'Med' ? 'Medium' : m[1]]++;
  }

  const sessions = [...text.matchAll(/^### \[(\d{4}-\d{2}-\d{2})\] Session (\d+)/gm)];
  if (!sessions.length) continue;
  const [, date, n] = sessions[sessions.length - 1];
  if (!latest || date > latest.date) latest = { plan, date, n };
  if (!fs.existsSync(path.join(root, `notes/${plan}/session-${n}/notes.md`))) {
    issues.push(`${plan} session ${n} has no notes file`);
  }
}

const tracker = read('progress/tracker.md');
const updated = (tracker.match(/\*\*Last updated\*\*: (\d{4}-\d{2}-\d{2})/) || [])[1];
if (latest && updated && updated < latest.date) {
  issues.push(`tracker last updated ${updated}, before the latest session on ${latest.date}`);
}

const weakSection = tracker.split('## Active Weak Areas')[1].split('\n## ')[0];
const overdue = weakSection
  .split('\n')
  .filter((l) => /\| \d{4}-\d{2}-\d{2} \|\s*$/.test(l))
  .map((l) => {
    const cells = l.split('|');
    return { name: cells[1].trim(), due: cells[cells.length - 2].trim() };
  })
  .filter((r) => r.due <= today)
  .sort((a, b) => a.due.localeCompare(b.due));

const reviews = ls('progress/weekly-reviews').filter((f) => /^\d{4}-\d{2}\.md$/.test(f)).sort();
const postings = read('progress/job-market.md')
  .split('## Postings')[1]
  .split('\n')
  .filter((l) => /^\| *\d{4}-\d{2}-\d{2}/.test(l)).length;
const total = problems.Easy + problems.Medium + problems.Hard;

console.log(`Study status (${today})`);
console.log(latest
  ? `- Last session: ${latest.plan} session ${latest.n}, ${latest.date} (${daysSince(latest.date)} days ago)`
  : '- Last session: none logged');
console.log(`- Weak areas overdue: ${overdue.length}`);
for (const r of overdue.slice(0, 3)) console.log(`  - ${r.due}: ${r.name.replace(/\*/g, '').slice(0, 70)}`);
console.log(`- Weekly reviews: ${reviews.length ? `last is ${reviews[reviews.length - 1]}` : 'none yet'}`);
console.log(`- Job postings logged: ${postings}`);
console.log(`- Problems logged: ${total} (Easy ${problems.Easy}, Medium ${problems.Medium}, Hard ${problems.Hard}); written up in practice/problems: ${ls('practice/problems').filter((f) => f !== '_template.md').length}`);
if (issues.length) {
  console.log('- Needs attention:');
  for (const i of issues) console.log(`  - ${i}`);
}
