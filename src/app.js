const { tasks } = require('./tasks');
const { weeklyReport, personalReport } = require('./report');
const { team } = require('./team');

// node src/app.js [ngày] [tên]: không có tên thì in báo cáo chung của nhóm.
const args = process.argv.slice(2);
if (args.length === 1 && args[0] === '--team') {
  console.log(team.join(', '));
} else {
  const [date, name] = args;
  const now = date ? new Date(date + 'T17:00:00') : new Date();
  console.log(name ? personalReport(tasks, now, name) : weeklyReport(tasks, now));
}
