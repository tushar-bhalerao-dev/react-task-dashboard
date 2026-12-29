import { useEffect, useMemo, useState } from 'react';

const seedTasks = [
  { id: 1, title: 'Design dashboard wireframe', priority: 'High', status: 'In progress', due: 'Today' },
  { id: 2, title: 'Write unit tests for filters', priority: 'Medium', status: 'To do', due: 'Tomorrow' },
  { id: 3, title: 'Review pull requests', priority: 'High', status: 'Done', due: 'Yesterday' },
  { id: 4, title: 'Update project documentation', priority: 'Low', status: 'To do', due: 'Friday' },
];

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem('focusboard-tasks'));
    return Array.isArray(saved) && saved.length ? saved : seedTasks;
  } catch {
    return seedTasks;
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('focusboard-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const stats = useMemo(() => ({
    total: tasks.length,
    done: tasks.filter((t) => t.status === 'Done').length,
    active: tasks.filter((t) => t.status === 'In progress').length,
    high: tasks.filter((t) => t.priority === 'High' && t.status !== 'Done').length,
  }), [tasks]);

  const visible = tasks.filter((t) =>
    (filter === 'All' || t.status === filter) &&
    t.title.toLowerCase().includes(query.toLowerCase())
  );

  function addTask(event) {
    event.preventDefault();
    if (!title.trim()) return;
    setTasks((prev) => [{ id: Date.now(), title: title.trim(), priority, status: 'To do', due: 'Today' }, ...prev]);
    setTitle('');
  }

  function cycleStatus(id) {
    const order = ['To do', 'In progress', 'Done'];
    setTasks((prev) => prev.map((t) => t.id === id
      ? { ...t, status: order[(order.indexOf(t.status) + 1) % order.length] }
      : t));
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const progress = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;

  return (
    <main className="app">
      <header>
        <div>
          <h1>FocusBoard</h1>
          <p>Plan the day, track priorities, finish what matters.</p>
        </div>
        <div className="progress" aria-label={'Progress ' + progress + '%'}>
          <strong>{progress}%</strong><span>complete</span>
        </div>
      </header>

      <section className="stats">
        <article><strong>{stats.total}</strong><span>Total tasks</span></article>
        <article><strong>{stats.active}</strong><span>In progress</span></article>
        <article><strong>{stats.done}</strong><span>Completed</span></article>
        <article><strong>{stats.high}</strong><span>High priority open</span></article>
      </section>

      <form className="add" onSubmit={addTask}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Add a new task..." aria-label="New task" />
        <select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="Priority">
          <option>High</option><option>Medium</option><option>Low</option>
        </select>
        <button type="submit">Add task</button>
      </form>

      <section className="toolbar">
        <div className="filters">
          {['All', 'To do', 'In progress', 'Done'].map((name) => (
            <button key={name} className={filter === name ? 'active' : ''} onClick={() => setFilter(name)}>{name}</button>
          ))}
        </div>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tasks..." aria-label="Search tasks" />
      </section>

      <section className="tasks">
        {visible.length === 0 && <p className="empty">No tasks match this view.</p>}
        {visible.map((task) => (
          <article key={task.id} className="task">
            <div>
              <h3 className={task.status === 'Done' ? 'done-title' : ''}>{task.title}</h3>
              <p>Due {task.due} · {task.status}</p>
            </div>
            <span className={'badge ' + task.priority.toLowerCase()}>{task.priority}</span>
            <button onClick={() => cycleStatus(task.id)}>Advance status</button>
            <button className="danger" onClick={() => removeTask(task.id)}>Delete</button>
          </article>
        ))}
      </section>

      <footer>Built by Tushar Bhalerao with React, Vite and CSS.</footer>
    </main>
  );
}
