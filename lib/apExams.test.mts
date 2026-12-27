import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AP_EXAMS, boardLines, daysUntil, examDay, studyPlan } from './apExams.ts';
import { PRESETS } from './presets/worlds.ts';

const bio = AP_EXAMS.find((e) => e.id === 'bio')!;

test('every AP world has an exam, on a weekday, that fits its billboard', () => {
  assert.deepEqual(AP_EXAMS.map((e) => e.id).sort(), PRESETS.filter((p) => p.group === 'course').map((p) => p.id).sort());
  for (const e of AP_EXAMS) {
    assert.ok(e.board.length <= 13, e.board);
    assert.match(examDay(e), /^(Mon|Tues|Wednes|Thurs|Fri)day, May \d+, 2027$/);
  }
});

test('days are counted by the calendar, whatever the time', () => {
  assert.equal(daysUntil(bio, new Date(2027, 4, 2, 23, 59)), 1);
  assert.equal(daysUntil(bio, new Date(2027, 4, 2, 0, 1)), 1);
  assert.equal(daysUntil(bio, new Date(2027, 4, 3, 23, 0)), 0);
  assert.equal(daysUntil(bio, new Date(2027, 4, 4, 0, 0)), -1);
  assert.equal(daysUntil(bio, new Date(2026, 11, 27, 12)), 127);
});

test('the billboard says days, then today, then done', () => {
  assert.deepEqual(boardLines(bio, new Date(2026, 11, 27)), { title: 'AP BIOLOGY', big: '127', unit: 'DAYS', foot: 'MON MAY 3' });
  assert.equal(boardLines(bio, new Date(2027, 4, 2)).unit, 'DAY');
  assert.equal(boardLines(bio, new Date(2027, 4, 3, 9)).big, 'TODAY');
  assert.equal(boardLines(bio, new Date(2027, 4, 9)).big, 'DONE!');
});

test('the plan spreads the units and keeps two weeks for practice', () => {
  assert.match(studyPlan(8, 127)!, /one every 2 weeks/);
  assert.match(studyPlan(8, 70)!, /one a week/);
  assert.match(studyPlan(8, 22)!, /one a day/);
  assert.match(studyPlan(8, 10)!, /practice test/);
  assert.equal(studyPlan(8, 0), null);
});
