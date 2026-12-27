// When each AP exam is, from College Board's calendar (apstudents.collegeboard.org/exam-calendar).
// Put the new dates in each summer, when it posts them. Session 1 starts at 8 a.m. at most schools and
// session 2 at noon.
export type ApExam = {
  id: string; // the ready-made world it goes with (lib/presets/worlds.ts)
  name: string;
  board: string; // as painted on the billboard: 13 letters at most
  date: string; // YYYY-MM-DD
  session: 1 | 2;
};

export const AP_EXAMS: ApExam[] = [
  { id: 'physicscm', name: 'AP Physics C: Mechanics', board: 'AP C: MECH', date: '2027-05-03', session: 1 },
  { id: 'bio', name: 'AP Biology', board: 'AP BIOLOGY', date: '2027-05-03', session: 2 },
  { id: 'gov', name: 'AP US Government', board: 'AP US GOV', date: '2027-05-04', session: 1 },
  { id: 'physics', name: 'AP Physics 1', board: 'AP PHYSICS 1', date: '2027-05-05', session: 2 },
  { id: 'physicsem', name: 'AP Physics C: E&M', board: 'AP C: E&M', date: '2027-05-05', session: 2 },
  { id: 'physics2', name: 'AP Physics 2', board: 'AP PHYSICS 2', date: '2027-05-06', session: 1 },
  { id: 'world', name: 'AP World History', board: 'AP WORLD', date: '2027-05-06', session: 1 },
  { id: 'chem', name: 'AP Chemistry', board: 'AP CHEMISTRY', date: '2027-05-06', session: 2 },
  { id: 'apush', name: 'AP US History', board: 'AP US HISTORY', date: '2027-05-07', session: 1 },
  { id: 'calc', name: 'AP Calculus AB and BC', board: 'AP CALCULUS', date: '2027-05-10', session: 1 },
  { id: 'lang', name: 'AP English Language', board: 'AP ENG LANG', date: '2027-05-12', session: 1 },
  { id: 'psych', name: 'AP Psychology', board: 'AP PSYCH', date: '2027-05-14', session: 2 },
];

const parts = (exam: ApExam) => exam.date.split('-').map(Number) as [number, number, number];

// When it starts, by the clock where the player is.
export function examStart(exam: ApExam): Date {
  const [y, m, d] = parts(exam);
  return new Date(y, m - 1, d, exam.session === 1 ? 8 : 12);
}

// Nights until exam day: 0 on the day, less than 0 after it. Counted by the calendar, so a clock change
// on the way doesn't lose a day.
export function daysUntil(exam: ApExam, now: Date): number {
  const [y, m, d] = parts(exam);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86_400_000);
}

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export function examDay(exam: ApExam): string {
  const at = examStart(exam);
  return `${DAYS[at.getDay()]}, ${MONTHS[at.getMonth()]} ${at.getDate()}, ${at.getFullYear()}`;
}

// The billboard's lines: the exam, the big number (or word), what it counts, and the date.
export function boardLines(exam: ApExam, now: Date): { title: string; big: string; unit: string; foot: string } {
  const days = daysUntil(exam, now);
  const at = examStart(exam);
  const foot = `${DAYS[at.getDay()].slice(0, 3)} ${MONTHS[at.getMonth()].slice(0, 3)} ${at.getDate()}`.toUpperCase();
  if (days < 0) return { title: exam.board, big: 'DONE!', unit: '', foot: 'WELL PLAYED' };
  if (days === 0) return { title: exam.board, big: 'TODAY', unit: '', foot: 'GOOD LUCK!' };
  return { title: exam.board, big: String(days), unit: days === 1 ? 'DAY' : 'DAYS', foot };
}

// How to spread a course's units over the days left, keeping the last two weeks for practice tests.
export const REVIEW_DAYS = 14;
export function studyPlan(units: number, days: number): string | null {
  if (days <= 0 || units <= 0) return null;
  const per = Math.floor((days - REVIEW_DAYS) / units);
  if (per < 1) return 'Close now. Do a practice test in The Exam house, then go back to the units you lost points on.';
  const pace = per === 1 ? 'one a day' : per >= 14 ? `one every ${Math.floor(per / 7)} weeks` : per === 7 ? 'one a week' : `one every ${per} days`;
  return `${units} units, ${pace}, leaves the last two weeks for practice tests.`;
}
