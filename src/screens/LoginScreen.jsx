import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BgEffects, Button, Card, Input, LogoIcon } from '../components/UI';

export default function LoginScreen({ onGoSignup }) {
  const { login, showToast } = useApp();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const ok = login(form.username, form.password);
    if (!ok) {
      setError('Invalid username or password.');
    } else {
      showToast('Welcome back!');
    }
  };

  const fillDemo = (u, p) => setForm({ username: u, password: p });

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <BgEffects />
      <div className="w-full max-w-md relative z-10">

        {/* Header */}
        <div className="text-center mb-10 animate-in">
          <div className="flex justify-center mb-6">
            <LogoIcon size="lg" />
          </div>
          <h1 className="text-3xl font-bold mb-2">FoodBridge</h1>
          <p className="text-slate-400">Connecting surplus food with those in need</p>
        </div>

        {/* Form Card */}
        <Card className="animate-in animate-delay-1">
          <h2 className="text-xl font-semibold mb-6">Welcome back</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Username"
              type="text"
              placeholder="Enter your username"
              value={form.username}
              onChange={e => setForm(p => ({ ...p, username: e.target.value }))}
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
              required
            />
            {error && <p className="text-sm text-[var(--danger)]">{error}</p>}
            <Button type="submit" variant="primary" className="w-full mt-6">Sign In</Button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-slate-400 text-sm">
              Don't have an account?{' '}
              <button onClick={onGoSignup} className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
                Sign up
              </button>
            </p>
          </div>
        </Card>

        {/* Demo Accounts */}
        <div className="mt-8 p-4 rounded-xl bg-slate-800/50 border border-slate-700 animate-in animate-delay-2">
          <p className="text-xs text-slate-400 mb-3 font-medium uppercase tracking-wide">Demo Accounts</p>
          <div className="grid grid-cols-3 gap-2 text-xs">
            {[
              { label: 'Admin',      color: 'text-emerald-400', u: 'admin',       p: 'admin123' },
              { label: 'Restaurant', color: 'text-blue-400',    u: 'restaurant1', p: 'rest123'  },
              { label: 'Employee',   color: 'text-amber-400',   u: 'employee1',   p: 'emp123'   },
            ].map(d => (
              <button
                key={d.u}
                onClick={() => fillDemo(d.u, d.p)}
                className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 transition-colors text-slate-300 text-left"
              >
                <span className={`block font-semibold ${d.color} mb-0.5`}>{d.label}</span>
                {d.u}/{d.p}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
