import type { TaskItem, WeddingConfig } from '../types/wedding';

export function weddingSchedule(wedding: WeddingConfig) {
  const ceremonies = [
    ['shaadi', 'Vivaah & Vedic Pheras'], ['roka', 'Roka / Engagement'],
    ['mehendi', 'Mehendi Ceremony'], ['haldi', 'Haldi Ceremony'],
    ['sangeet', 'Sangeet Night'], ['reception', 'Reception'],
  ] as const;
  return ceremonies.flatMap(([id, name]) => {
    const saved = id === 'shaadi' && !/^\d{4}-\d{2}-\d{2}$/.test(wedding.weddingDate)
      ? undefined : wedding.ceremonySchedule?.[id];
    const dateTime = saved?.dateTime || (id === 'shaadi' ? wedding.weddingDate : '');
    if (!dateTime) return [];
    const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(dateTime);
    const date = new Date(dateOnly ? `${dateTime}T00:00:00` : dateTime);
    return [{
      id, name: saved?.isDemo ? `${name} (suggested schedule)` : name,
      date: date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
      time: dateOnly ? 'Time not scheduled' : date.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }),
      muhurat: saved?.isDemo ? 'Suggested timing - not confirmed' : wedding.muhuratTime || 'Wedding ceremony',
      theme: saved?.theme || 'Wedding celebration',
    }];
  });
}

export function weddingContacts(tasks: TaskItem[]) {
  const contacts = new Map<string, { name: string; phone: string; role: string }>();
  for (const task of tasks) {
    const phone = task.assignedToPhone?.trim();
    if (phone) contacts.set(phone, { name: task.assignedToName, phone, role: task.assignedFamilyRole || 'Family coordinator' });
  }
  return [...contacts.values()];
}
