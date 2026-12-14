const assert = require('assert');
const cycle = require('../cycle-utils.js');

assert.strictEqual(cycle.daysBetween('2024-02-28', '2024-03-01'), 2);
assert.strictEqual(cycle.daysBetween('2024-02-29', '2024-03-01'), 1);
assert.strictEqual(cycle.daysBetween('2026-03-08', '2026-03-09'), 1);
assert.strictEqual(cycle.addDays('2024-02-28', 2), '2024-03-01');
assert.strictEqual(cycle.addDays('2023-12-31', 1), '2024-01-01');
assert.strictEqual(cycle.isDateKey('2024-02-29'), true);
assert.strictEqual(cycle.isDateKey('2023-02-29'), false);
assert.strictEqual(cycle.daysBetween('bad-date', '2024-01-01'), null);
assert.strictEqual(cycle.cycleDay('2024-03-01', '2024-02-28'), 3);
assert.strictEqual(cycle.cycleDay('2024-02-29', '2024-03-02', ['2024-02-01']), 29);
assert.strictEqual(cycle.cycleDay('2024-01-31', '2024-02-01', []), null);
assert.strictEqual(cycle.averageCycleLength(['2024-01-01', '2024-01-29', '2024-02-26']), 28);
assert.strictEqual(cycle.averageCycleLength(['2024-01-01', '2024-01-05']), null);

console.log('Pruebas de ciclo: todas pasaron.');
