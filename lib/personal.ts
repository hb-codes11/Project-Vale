export type Task = { id: string; text: string; completed: string | null };

export function localDay(date: Date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-');
}

export function parseName(value: unknown) {
  return typeof value === 'string' && value.length <= 32 ? value.trim() : null;
}

export function parseTasks(value: unknown): Task[] {
  if (!Array.isArray(value)) return [];
  const ids = new Set<string>();
  return value.filter(item => {
    if (!item || typeof item.id !== 'string' || ids.has(item.id) ||
        typeof item.text !== 'string' || !item.text.trim() || item.text.length > 160 ||
        !(item.completed === null || typeof item.completed === 'string')) return false;
    ids.add(item.id);
    return true;
  });
}

export function todaysTasks(tasks: Task[], day: string) {
  return tasks.filter(task => task.completed === null || task.completed === day);
}
