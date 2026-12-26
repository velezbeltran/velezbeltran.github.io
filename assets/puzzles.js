// The first round is already shuffled in data/puzzles.yaml. Its order is the log.
const weekMs = 7 * 86400000;
const firstMonday = Date.UTC(2026, 11, 21);
const launch = Date.UTC(2026, 11, 26);

function puzzleOrder(count, round) {
  const ids = Array.from({length: count}, (_, i) => i);
  if (!round || count < 3) return ids;
  // Seeded Fisher–Yates. Every browser can reconstruct a round independently.
  let seed = Math.imul(round, 0x9e3779b9);
  for (let i = count - 1; i > 0; --i) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const j = Math.floor((seed >>> 0) / 4294967296 * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}

function puzzleSchedule(count, now) {
  const week = Math.max(0, Math.floor((now - firstMonday) / weekMs));
  const round = Math.floor(week / count);
  const order = puzzleOrder(count, round);
  // Only swap the first two so the previous round’s last slot stays predictable.
  if (round && count > 2 && order[0] === puzzleOrder(count, round - 1).at(-1)) {
    [order[0], order[1]] = [order[1], order[0]];
  }
  const index = week % count;
  const start = firstMonday + round * count * weekMs;
  return {order, round, index, start, next: firstMonday + (week + 1) * weekMs};
}

function watchPuzzleWeek(count, show) {
  let timer;
  function refresh() {
    clearTimeout(timer);
    const now = Date.now();
    const schedule = puzzleSchedule(count, now);
    show(schedule);
    timer = setTimeout(refresh, schedule.next - now + 100);
  }
  refresh();
  window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
}

function showWeeklyPuzzle(questions) {
  const target = document.querySelector('#probability .puzzle-question');
  let current;
  watchPuzzleWeek(questions.length, ({order, index}) => {
    if (current === order[index]) return;
    current = order[index];
    // These are trusted Hugo-rendered paragraphs, including inline MathML.
    target.innerHTML = questions[current];
  });
}
