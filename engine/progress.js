// Persist level progress only. The game still works if browser storage is blocked.
const storageKey = 'build-an-eye.progress.v1';

export function createProgress(order) {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(storageKey));
  } catch {}
  const completed = new Set(order.filter(key =>
    Array.isArray(saved?.completed) && saved.completed.includes(key)));
  let current = order.includes(saved?.current) ? saved.current : null;
  let finished = saved?.finished === true;

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        current, completed: [...completed], finished
      }));
    } catch {}
  }

  return {
    get action() {
      if (finished) return 'replay';
      if (completed.size === order.length) return 'survey';
      return current || completed.size ? 'resume' : 'start';
    },
    get destination() {
      if (finished) return order[0];
      if (current && !completed.has(current)) return current;
      // After a grade, follow the level order and wrap to any skipped cards.
      const index = order.indexOf(current) + 1;
      return [...order.slice(index), ...order.slice(0, index)]
        .find(key => !completed.has(key)) ?? 'survey';
    },
    enter(key) {
      current = key;
      save();
    },
    grade(key) {
      completed.add(key);
      save();
    },
    retry(key) {
      completed.delete(key);
      current = key;
      save();
    },
    finish() {
      finished = true;
      save();
    },
    restart() {
      finished = false;
      completed.clear();
      current = order[0];
      save();
    }
  };
}
