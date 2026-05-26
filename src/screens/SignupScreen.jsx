import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BgEffects, Button, Card, Input, LogoIcon } from '../components/UI';

export default function SignupScreen({ onGoLogin }) {
  const { signup, login, showToast } = useApp();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm(p => ({ ...p, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }

    const newUser = signup(form);
    if (!newUser) { setError('An account with this email already exists.'); return; }
    login(newUser.username, newUser.password);
    showToast('Account created! Welcome to FoodBridge.');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <BgEffects />
      <div className="w-full max-w-md relative z-10">

        <div className="text-center mb-10 animate-in">
          <div className="flex justify-center mb-6">
            <LogoIcon size="lg" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Join FoodBridge</h1>
          <p className="text-slate-400">Register your restaurant to start donating</p>
        </div>

        <Card className="animate-in animate-delay-1">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5 text-slate-300">Role</label>
              <select className="w-full px-4 py-3.5 bg-[var(--bg)] border border-[var(--border)] rounded-[10px] text-[var(--fg)] text-[15px] focus:outline-none focus:border-[var(--accent)]">
                <option value="restaurant">Restaurant</option>
              </select>
            </div>
            <Input label="Restaurant Name"  type="text"     placeholder="Enter restaurant name"  value={form.name}     onChange={set('name')}     required />
            <Input label="Email"            type="email"    placeholder="Enter email address"     value={form.email}    onChange={set('email')}    required />
            <Input label="Phone"            type="tel"      placeholder="+880 1XXX-XXXXXX"        value={form.phone}    onChange={set('phone')}    required />
            <Input label="Password"         type="password" placeholder="Create a password"       value={form.password} onChange={set('password')} required />
            <Input label="Confirm Password" type="password" placeholder="Confirm your password"   value={form.confirm}  onChange={set('confirm')}  required />
            {error && <p className="text-sm text-[var(--danger)]">{error}</p>}
            <Button type="submit" variant="primary" className="w-full mt-6">Create Account</Button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-slate-400 text-sm">
              Already have an account?{' '}
              <button onClick={onGoLogin} className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
                Sign in
              </button>
            </p>
          </div>
        </Card>

      </div>
    </div>
  );
}
