import { useState } from 'react';
import { useApp } from "../context/AppContext";
import { Badge, Button, Card, Input, Select, StatCard } from '../components/UI';

//     Restaurant Overview                                                       
function RestaurantOverview({ onNavigate }) {
  const { donations, currentUser } = useApp();
  const mine = donations.filter(d => d.restaurantId === currentUser.id);

  const stats = {
    total:     mine.length,
    pending:   mine.filter(d => d.status === 'pending').length,
    active:    mine.filter(d => ['accepted','collected'].includes(d.status)).length,
    completed: mine.filter(d => d.status === 'completed').length,
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold mb-1">Welcome, {currentUser.name}!</h2>
          <p className="text-[var(--fg-muted)] text-sm">Manage and track your food donations</p>
        </div>
        <Button variant="primary" onClick={() => onNavigate('new-donation')}>
          ➕ New Donation
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Donations" value={stats.total}     icon="📦" delay="animate-delay-1" />
        <StatCard label="Pending"         value={stats.pending}   icon="⏳" color="text-[var(--warning)]" delay="animate-delay-2" />
        <StatCard label="In Progress"     value={stats.active}    icon="🚚" color="text-[var(--info)]"    delay="animate-delay-3" />
        <StatCard label="Completed"       value={stats.completed} icon="✅" color="text-[var(--accent)]"  delay="animate-delay-4" />
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Recent Donations</h3>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('donations')}>View All →</Button>
        </div>
        {mine.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-4xl mb-3">🍽️</p>
            <p className="text-[var(--fg-muted)] text-sm">No donations yet. Start by creating one!</p>
            <Button variant="primary" className="mt-4" onClick={() => onNavigate('new-donation')}>Create First Donation</Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {['Food Type','Quantity','Expiry','Status'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-[0.5px] text-[var(--fg-muted)] border-b border-[var(--border)]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mine.slice(0,5).map(d => (
                  <tr key={d.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-3 text-sm border-b border-[var(--border)] font-medium">{d.foodType}</td>
                    <td className="px-4 py-3 text-sm border-b border-[var(--border)]">{d.quantity}</td>
                    <td className="px-4 py-3 text-sm text-[var(--fg-muted)] border-b border-[var(--border)] whitespace-nowrap">
                      {new Date(d.expiryTime).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 border-b border-[var(--border)]"><Badge status={d.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

//     My Donations                                                              
function MyDonations() {
  const { donations, currentUser } = useApp();
  const mine = donations.filter(d => d.restaurantId === currentUser.id);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-1">My Donations</h2>
        <p className="text-[var(--fg-muted)] text-sm">{mine.length} total donations</p>
      </div>

      {mine.length === 0 ? (
        <Card className="text-center py-16">
          <p className="text-4xl mb-3">📦</p>
          <p className="text-[var(--fg-muted)]">No donations yet.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {mine.map(d => (
            <Card key={d.id} className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <p className="font-semibold">{d.foodType}</p>
                  <Badge status={d.status} />
                </div>
                <p className="text-sm text-[var(--fg-muted)]">Qty: {d.quantity} · Expires: {new Date(d.expiryTime).toLocaleString()}</p>
                {d.notes && <p className="text-sm text-[var(--fg-muted)] italic">"{d.notes}"</p>}
              </div>
              <p className="text-xs text-[var(--fg-muted)] whitespace-nowrap">{new Date(d.createdAt).toLocaleDateString()}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

//     New Donation Form                                                         
function NewDonation({ onNavigate }) {
  const { addDonation, showToast } = useApp();
  const [form, setForm] = useState({ foodType: '', quantity: '', expiryTime: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const set = (key) => (e) => setForm(p => ({ ...p, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    addDonation(form);
    showToast('Donation submitted successfully!');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="text-6xl animate-in">✅</div>
        <h2 className="text-2xl font-bold animate-in animate-delay-1">Donation Submitted!</h2>
        <p className="text-[var(--fg-muted)] animate-in animate-delay-2">Our team will review and assign an employee shortly.</p>
        <div className="flex gap-3 animate-in animate-delay-3">
          <Button variant="secondary" onClick={() => setSubmitted(false)}>Submit Another</Button>
          <Button variant="primary"   onClick={() => onNavigate('donations')}>View My Donations</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <h2 className="text-2xl font-bold mb-1">New Donation</h2>
        <p className="text-[var(--fg-muted)] text-sm">Submit surplus food for collection</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-5">
          <Select label="Food Type" value={form.foodType} onChange={set('foodType')} required>
            <option value="">Select food type…</option>
            {['Cooked Meals','Raw Ingredients','Bread & Bakery','Fruits & Vegetables','Beverages','Packaged Food','Other'].map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </Select>
          <Input label="Quantity"       type="text"     placeholder="e.g. 50 portions, 10 kg" value={form.quantity}   onChange={set('quantity')}   required />
          <Input label="Expiry Time"    type="datetime-local"                                  value={form.expiryTime} onChange={set('expiryTime')} required />
          <div>
            <label className="block text-sm font-medium mb-1.5 text-slate-300">Notes (optional)</label>
            <textarea
              className="w-full px-4 py-3.5 bg-[var(--bg)] border border-[var(--border)] rounded-[10px] text-[var(--fg)] text-[15px]
                         resize-none placeholder:text-[var(--fg-muted)] focus:outline-none focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_var(--accent-glow)]"
              rows={3}
              placeholder="Any additional details about the food…"
              value={form.notes}
              onChange={set('notes')}
            />
          </div>
          <Button type="submit" variant="primary" className="w-full">Submit Donation</Button>
        </form>
      </Card>
    </div>
  );
}

//     Router                                                                    
export default function RestaurantDashboard({ page, onNavigate }) {
  if (page === 'donations')    return <MyDonations />;
  if (page === 'new-donation') return <NewDonation onNavigate={onNavigate} />;
  return <RestaurantOverview onNavigate={onNavigate} />;
}
