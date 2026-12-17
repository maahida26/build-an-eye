// Keep the original key so earlier visits and attempted levels survive the upgrade.
const storageKey = 'build-an-eye.progress.v1';

export function createProgress(order, restoreDesign) {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(storageKey));
  } catch {}
  const completed = new Set(order.filter(key =>
    Array.isArray(saved?.completed) && saved.completed.includes(key)));
  let current = order.includes(saved?.current) ? saved.current : null;
  let finished = saved?.finished === true && completed.size === order.length;
  const levels = {};

  for (const key of order) {
    const level = saved?.levels?.[key];
    if (!level) continue;
    const drafts = {};
    for (const draft of Object.values(level.drafts ?? {})) {
      const design = restoreDesign(draft);
      if (design) drafts[design.type] = design;
    }
    const submission = restoreDesign(level.submission);
    if (submission) completed.add(key);
    levels[key] = { active: level.active, drafts, submission };
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        current, completed: [...completed], finished, levels
      }));
    } catch {
      // Private browsing or a full quota can restrict storage. Keep in-memory progress.
    }
  }

  return {
    get surveyReady() {
      return completed.size === order.length;
    },
    get action() {
      if (finished) return 'replay';
      if (this.surveyReady) return 'survey';
      return current || completed.size ? 'resume' : 'start';
    },
    get destination() {
      if (finished) return order[0];
      if (current && !completed.has(current)) return current;
      return this.next;
    },
    get next() {
      // Skip previously attempted levels, wrapping around for direct card visits.
      const index = order.indexOf(current) + 1;
      return [...order.slice(index), ...order.slice(0, index)]
        .find(key => !completed.has(key)) ?? 'survey';
    },
    hasDesign(key) {
      return Boolean(levels[key]);
    },
    submission(key) {
      return levels[key]?.submission;
    },
    enter(key) {
      current = key;
      save();
      return levels[key];
    },
    edit(key, build, drafts) {
      levels[key] = { active: build.type, drafts, submission: levels[key]?.submission };
      save();
    },
    grade(key, build, drafts) {
      completed.add(key);
      levels[key] = { active: build.type, drafts, submission: { ...build } };
      save();
    },
    retry(key) {
      // A new draft does not erase an attempt or revoke survey access.
      levels[key] = { drafts: {}, submission: levels[key]?.submission };
      save();
    },
    finish() {
      if (!this.surveyReady) return;
      finished = true;
      save();
    },
    restart() {
      finished = false;
      completed.clear();
      for (const key of order) delete levels[key];
      current = order[0];
      save();
    }
  };
}
