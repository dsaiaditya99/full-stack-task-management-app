import { useEffect, useMemo, useState } from 'react';
import { LogOut, Plus, Trash2 } from 'lucide-react';
import Button from '../components/Button.jsx';
import Input from '../components/Input.jsx';
import Textarea from '../components/Textarea.jsx';
import { getApiError } from '../api/client.js';
import { createTask, deleteTask, fetchTasks, updateTask } from '../api/tasks.js';
import { useAuth } from '../context/AuthContext.jsx';

const emptyTask = {
  title: '',
  description: '',
  dueDate: ''
};

const DashboardPage = () => {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyTask);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { logout, user } = useAuth();

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.status === 'completed').length;
    return {
      total: tasks.length,
      completed,
      pending: tasks.length - completed
    };
  }, [tasks]);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        setTasks(await fetchTasks());
      } catch (err) {
        setError(getApiError(err));
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submitTask = async (event) => {
    event.preventDefault();
    setError('');
    setSaving(true);

    try {
      const task = await createTask({
        ...form,
        dueDate: form.dueDate || null
      });
      setTasks((current) => [task, ...current]);
      setForm(emptyTask);
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (task) => {
    setError('');

    try {
      const nextStatus = task.status === 'pending' ? 'completed' : 'pending';
      const updatedTask = await updateTask(task.id, { status: nextStatus });
      setTasks((current) => current.map((item) => (item.id === task.id ? updatedTask : item)));
    } catch (err) {
      setError(getApiError(err));
    }
  };

  const removeTask = async (taskId) => {
    setError('');

    try {
      await deleteTask(taskId);
      setTasks((current) => current.filter((task) => task.id !== taskId));
    } catch (err) {
      setError(getApiError(err));
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div>
            <p className="text-sm text-slate-500">Signed in as {user?.email}</p>
            <h1 className="text-2xl font-bold text-slate-950">TaskFlow</h1>
          </div>
          <Button variant="secondary" onClick={logout}>
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-6 lg:grid-cols-[360px_1fr]">
        <aside className="space-y-4">
          <form className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm" onSubmit={submitTask}>
            <h2 className="text-lg font-bold text-slate-950">Create task</h2>
            <div className="mt-4 space-y-4">
              <Input
                id="title"
                name="title"
                label="Title"
                value={form.title}
                onChange={updateField}
                maxLength={140}
                required
              />
              <Textarea
                id="description"
                name="description"
                label="Description"
                value={form.description}
                onChange={updateField}
                maxLength={2000}
              />
              <Input
                id="dueDate"
                name="dueDate"
                label="Due date"
                type="date"
                value={form.dueDate}
                onChange={updateField}
              />
            </div>
            <Button className="mt-5 w-full" disabled={saving} type="submit">
              <Plus className="h-4 w-4" />
              {saving ? 'Adding...' : 'Add task'}
            </Button>
          </form>

          <div className="grid grid-cols-3 gap-3">
            {[
              ['Total', stats.total],
              ['Pending', stats.pending],
              ['Done', stats.completed]
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-slate-200 bg-white p-4 text-center shadow-sm">
                <div className="text-2xl font-bold text-slate-950">{value}</div>
                <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </aside>

        <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-lg font-bold text-slate-950">Your tasks</h2>
          </div>

          {error ? <div className="m-5 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div> : null}

          {loading ? (
            <div className="p-8 text-center text-sm text-slate-500">Loading tasks...</div>
          ) : tasks.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">No tasks yet. Add your first one.</div>
          ) : (
            <ul className="divide-y divide-slate-200">
              {tasks.map((task) => (
                <li key={task.id} className="flex flex-col gap-4 p-5 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        className={`rounded-md px-2 py-1 text-xs font-bold uppercase ${
                          task.status === 'completed'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                        onClick={() => toggleStatus(task)}
                        type="button"
                      >
                        {task.status}
                      </button>
                      {task.dueDate ? <span className="text-xs text-slate-500">Due {task.dueDate}</span> : null}
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-slate-950">{task.title}</h3>
                    {task.description ? <p className="mt-1 text-sm leading-6 text-slate-600">{task.description}</p> : null}
                  </div>
                  <Button variant="danger" onClick={() => removeTask(task.id)} aria-label={`Delete ${task.title}`}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
};

export default DashboardPage;
