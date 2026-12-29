export type Task = { id: string; title: string; date: string; time: string; done: boolean; goalId: string; priority: 'Normal' | 'Important' };
export type Goal = { id: string; title: string; description: string; milestones: { id: string; title: string; done: boolean }[] };
export type Note = { id: string; title: string; body: string; goalId: string; pinned: boolean; updated: string };
export type Routine = { id: string; title: string; days: number[]; completed: string[] };
export type Workspace = { version: 1; name: string; theme: 'dusk' | 'rose'; motion?: boolean; introCompleted?: boolean; sample: boolean; tasks: Task[]; goals: Goal[]; notes: Note[]; routines: Routine[] };
export const STORAGE_KEY = 'nook.workspace.v1';
export const uid = () => crypto.randomUUID();
export function localDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
export function offsetDate(offset: number, from = localDate()) {
  const date = new Date(`${from}T12:00:00`);
  date.setDate(date.getDate()+offset);
  return localDate(date);
}
export function prettyDate(date: string, options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' }) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', options);
}
export function prettyTime(time: string) {
  if (!time) return 'Any time';
  const [hour, minute] = time.split(':').map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2,'0')} ${hour >= 12 ? 'PM' : 'AM'}`;
}
export function routineDue(routine: Routine, date: string) {
  return routine.days.includes(new Date(`${date}T12:00:00`).getDay());
}
export function emptyWorkspace(name = ''): Workspace {
  return { version: 1, name, theme: 'dusk', sample: false, tasks: [], goals: [], notes: [], routines: [] };
}
/** Remove the bundled examples from older workspaces, retaining user-created records. */
export function removeLegacyExamples(workspace: Workspace): Workspace {
  if (!workspace.sample) return workspace;
  const matches = (id: string, title: string, examples: Record<string, string>) => examples[id] === title;
  const taskExamples: Record<string, string> = {
    t1: 'Morning reading', t2: 'Outline portfolio project', t3: 'Review design inspiration',
    t4: 'Plan the week ahead', t5: 'Collect reference images'
  };
  const historyTitles = ['Review ideas', 'Read a chapter', 'Organize notes', 'Weekly planning'];
  const goalExamples = { g1: 'Build my creative portfolio', g2: 'Read more books' };
  const noteExamples = { n1: 'Portfolio inspiration', n2: 'Books to explore' };
  const routineExamples = { r1: 'Read 10 pages', r2: 'Take a walk', r3: 'Evening reset' };
  const goalDetails: Record<string, [string, string[]]> = {
    g1: ['Bring my best projects together in one place.', ['Gather past projects','Draft case studies','Design the portfolio','Publish and share']],
    g2: ['Make room for a little more reading.', ['Choose a reading list','Finish the first book']]
  };
  const goals = workspace.goals.filter(g => {
    const detail=goalDetails[g.id];
    return !matches(g.id,g.title,goalExamples) || !detail || g.description!==detail[0] ||
      g.milestones.length!==detail[1].length || g.milestones.some((m,i)=>m.title!==detail[1][i]);
  });
  const goalIds = new Set(goals.map(g => g.id));
  const keepLink = (id: string) => goalIds.has(id) ? id : '';
  return {
    ...workspace, sample: false, name: workspace.name === 'Alex' ? '' : workspace.name,
    introCompleted: workspace.name === 'Alex' || !workspace.name ? false : workspace.introCompleted, goals,
    tasks: workspace.tasks.filter(t => {
      const history = /^history-[0-4]-([0-3])$/.exec(t.id);
      return !matches(t.id, t.title, taskExamples) && !(history && historyTitles[Number(history[1])] === t.title);
    }).map(t => ({ ...t, goalId: keepLink(t.goalId) })),
    notes: workspace.notes.filter(n => !matches(n.id,n.title,noteExamples) ||
      n.body!==({n1:'Explore warm colors, editorial typography and simple project stories.',n2:'Keep a list of the next books to read.'} as Record<string,string>)[n.id])
      .map(n => ({ ...n, goalId: keepLink(n.goalId) })),
    routines: workspace.routines.filter(r => !matches(r.id,r.title,routineExamples) || new Set(r.days).size!==7)
  };
}
export function isWorkspace(value: unknown): value is Workspace {
  if (!value || typeof value !== 'object') return false;
  const w = value as Workspace;
  const record = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object';
  const date = (v: unknown) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(new Date(`${v}T12:00:00`).getTime()) && localDate(new Date(`${v}T12:00:00`)) === v;
  const base = (v: unknown): v is Record<string, unknown> => record(v) && typeof v.id === 'string' && typeof v.title === 'string';
  if (!(w.version === 1 && typeof w.name === 'string' && ['dusk','rose'].includes(w.theme)
    && typeof w.sample === 'boolean' && Array.isArray(w.tasks) && Array.isArray(w.goals)
    && Array.isArray(w.notes) && Array.isArray(w.routines))) return false;
  if (!w.goals.every(g => base(g) && typeof g.description === 'string' && Array.isArray(g.milestones)
    && g.milestones.every(m => base(m) && typeof m.done === 'boolean'))) return false;
  const goalIds = new Set(w.goals.map(g=>g.id));
  const link = (id: unknown) => typeof id === 'string' && (!id || goalIds.has(id));
  return w.tasks.every(t => base(t) && (t.date === '' || date(t.date)) && typeof t.time === 'string'
      && (t.time === '' || /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t.time)) && typeof t.done === 'boolean'
      && link(t.goalId) && ['Normal','Important'].includes(t.priority))
    && w.notes.every(n => base(n) && typeof n.body === 'string' && link(n.goalId) && typeof n.pinned === 'boolean' && date(n.updated))
    && w.routines.every(r => base(r) && Array.isArray(r.days) && r.days.every(d=>Number.isInteger(d)&&d>=0&&d<=6)
      && Array.isArray(r.completed) && r.completed.every(date));
}

