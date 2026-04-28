import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Button from '../components/Button.jsx';
import Input from '../components/Input.jsx';
import { getApiError } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

const initialValues = {
  name: '',
  email: '',
  password: ''
};

const AuthPage = () => {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState(initialValues);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, signup } = useAuth();
  const isSignup = mode === 'signup';

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = isSignup
        ? form
        : {
            email: form.email,
            password: form.password
          };

      await (isSignup ? signup(payload) : login(payload));
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-slate-50 lg:grid-cols-[1fr_460px]">
      <section className="flex flex-col justify-between bg-ink px-8 py-10 text-white lg:px-14">
        <div className="text-xl font-bold">TaskFlow</div>
        <div className="max-w-2xl py-16">
          <p className="mb-4 inline-flex rounded-md bg-white/10 px-3 py-1 text-sm text-blue-100">
            Mini SaaS task management
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Work stays private to the person doing it.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
            Secure accounts, protected task lists, and a clean workspace for tracking what is pending and what is done.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-slate-300 md:grid-cols-3">
          {['JWT auth', 'PostgreSQL data', 'User-owned tasks'].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-blue-300" />
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="flex items-center justify-center px-5 py-10">
        <form className="w-full max-w-sm rounded-lg border border-slate-200 bg-white p-6 shadow-sm" onSubmit={submit}>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-950">
              {isSignup ? 'Create your account' : 'Welcome back'}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {isSignup ? 'Start with a secure workspace.' : 'Sign in to manage your tasks.'}
            </p>
          </div>

          <div className="space-y-4">
            {isSignup ? (
              <Input id="name" name="name" label="Name" value={form.name} onChange={updateField} required />
            ) : null}
            <Input
              id="email"
              name="email"
              label="Email"
              type="email"
              value={form.email}
              onChange={updateField}
              required
            />
            <Input
              id="password"
              name="password"
              label="Password"
              type="password"
              value={form.password}
              onChange={updateField}
              minLength={8}
              required
            />
          </div>

          {error ? (
            <div className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
          ) : null}

          <Button className="mt-6 w-full" disabled={loading} type="submit">
            {loading ? 'Please wait...' : isSignup ? 'Sign up' : 'Log in'}
          </Button>

          <button
            className="mt-4 w-full text-center text-sm font-medium text-brand hover:text-blue-700"
            type="button"
            onClick={() => {
              setMode(isSignup ? 'login' : 'signup');
              setError('');
            }}
          >
            {isSignup ? 'Already have an account? Log in' : 'New here? Create an account'}
          </button>
        </form>
      </section>
    </main>
  );
};

export default AuthPage;
