import { useState } from 'react';
import { useApp } from "../context/AppContext";
import { Badge, Button, Card, Modal, StatCard } from '../components/UI';

//   Admin Overview                    
function AdminOverview({ onNavigate }) {
  const { donations, employees, restaurants } = useApp();

  const stats = {
    total:     donations.length,
    pending:   donations.filter(d => d.status === 'pending').length,
    collected: donations.filter(d => d.status === 'collected').length,
    completed: donations.filter(d => d.status === 'completed').length,
  };

  const recent = [...donations].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-1">Dashboard</h2>
        <p className="text-[var(--fg-muted)] text-sm">Overview of all donation activities</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Donations"   value={stats.total}     icon="📦" delay="animate-delay-1" />
        <StatCard label="Pending Review"    value={stats.pending}   icon="⏳" color="text-[var(--warning)]" delay="animate-delay-2" />
        <StatCard label="Being Collected"   value={stats.collected} icon="🚚" color="text-[var(--info)]"    delay="animate-delay-3" />
        <StatCard label="Completed"         value={stats.completed} icon="✅" color="text-[var(--accent)]"  delay="animate-delay-4" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <p className="text-sm text-[var(--fg-muted)] mb-1">Total Employees</p>
          <p className="text-3xl font-bold">{employees.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-[var(--fg-muted)] mb-1">Registered Restaurants</p>
          <p className="text-3xl font-bold">{restaurants.length}</p>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Recent Donations</h3>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('donations')}>View All →</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {['Restaurant', 'Food Type', 'Qty', 'Status', 'Date'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-[0.5px] text-[var(--fg-muted)] border-b border-[var(--border)]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recent.map(d => (
                <tr key={d.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-4 py-3 text-sm border-b border-[var(--border)]">{d.restaurantName}</td>
                  <td className="px-4 py-3 text-sm border-b border-[var(--border)]">{d.foodType}</td>
                  <td className="px-4 py-3 text-sm border-b border-[var(--border)]">{d.quantity}</td>
                  <td className="px-4 py-3 border-b border-[var(--border)]"><Badge status={d.status} /></td>
                  <td className="px-4 py-3 text-sm text-[var(--fg-muted)] border-b border-[var(--border)]">
                    {new Date(d.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

//   Admin All Donations                  
function AdminDonations() {
  const { donations, employees, updateDonationStatus, showToast } = useApp();
  const [assignModal, setAssignModal]     = useState(null); // donation being assigned
  const [selectedEmp, setSelectedEmp]     = useState(null);
  const [filterStatus, setFilterStatus]   = useState('all');

  const filtered = filterStatus === 'all' ? donations : donations.filter(d => d.status === filterStatus);

  const openAssign = (donation) => { setAssignModal(donation); setSelectedEmp(null); };
  const closeAssign = () => { setAssignModal(null); setSelectedEmp(null); };

  const confirmAssign = () => {
    if (!selectedEmp) return;
    updateDonationStatus(assignModal.id, 'accepted', selectedEmp);
    showToast('Employee assigned successfully!');
    closeAssign();
  };

  const handleReject = (id) => {
    updateDonationStatus(id, 'rejected');
    showToast('Donation rejected.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold mb-1">All Donations</h2>
          <p className="text-[var(--fg-muted)] text-sm">{donations.length} total donations</p>
        </div>
        <select
          className="px-4 py-2 bg-[var(--card)] border border-[var(--border)] rounded-[10px] text-sm text-[var(--fg)] focus:outline-none focus:border-[var(--accent)]"
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
        >
          {['all','pending','accepted','collected','completed','rejected'].map(s => (
            <option key={s} value={s}>{s === 'all' ? 'All Statuses' : s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>

      <Card hover={false}>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {['Restaurant','Food Type','Quantity','Expiry','Status','Assigned To','Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-[0.5px] text-[var(--fg-muted)] border-b border-[var(--border)] whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(d => {
                const emp = employees.find(e => e.id === d.assignedTo);
                return (
                  <tr key={d.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-3 text-sm border-b border-[var(--border)] font-medium">{d.restaurantName}</td>
                    <td className="px-4 py-3 text-sm border-b border-[var(--border)]">{d.foodType}</td>
                    <td className="px-4 py-3 text-sm border-b border-[var(--border)]">{d.quantity}</td>
                    <td className="px-4 py-3 text-sm text-[var(--fg-muted)] border-b border-[var(--border)] whitespace-nowrap">
                      {new Date(d.expiryTime).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 border-b border-[var(--border)]"><Badge status={d.status} /></td>
                    <td className="px-4 py-3 text-sm border-b border-[var(--border)]">{emp?.name ?? '—'}</td>
                    <td className="px-4 py-3 border-b border-[var(--border)]">
                      {d.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button size="sm" variant="primary"  onClick={() => openAssign(d)}>Assign</Button>
                          <Button size="sm" variant="danger"   onClick={() => handleReject(d.id)}>Reject</Button>
                        </div>
                      )}
                      {d.status !== 'pending' && <span className="text-xs text-[var(--fg-muted)]">—</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="text-center text-[var(--fg-muted)] py-12 text-sm">No donations found.</p>
          )}
        </div>
      </Card>

      {/* Assign Modal */}
      <Modal open={!!assignModal} onClose={closeAssign} title="Assign Employee">
        <p className="text-slate-400 text-sm mb-6">Select an employee to assign this food collection task.</p>
        <div className="space-y-2 mb-6">
          {employees.map(emp => (
            <label key={emp.id} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all
              ${selectedEmp === emp.id ? 'border-[var(--accent)] bg-[rgba(16,185,129,0.05)]' : 'border-[var(--border)] hover:bg-[var(--card-hover)]'}`}>
              <input type="radio" name="emp" className="accent-[var(--accent)]"
                checked={selectedEmp === emp.id} onChange={() => setSelectedEmp(emp.id)} />
              <div>
                <p className="font-medium text-sm">{emp.name}</p>
                <p className="text-xs text-[var(--fg-muted)]">{emp.email}</p>
              </div>
            </label>
          ))}
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={closeAssign}>Cancel</Button>
          <Button variant="primary"   className="flex-1" onClick={confirmAssign} disabled={!selectedEmp}>Assign</Button>
        </div>
      </Modal>
    </div>
  );
}

//   Admin Employees                    ─
function AdminEmployees() {
  const { employees, donations } = useApp();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-1">Employees</h2>
        <p className="text-[var(--fg-muted)] text-sm">{employees.length} registered employees</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {employees.map(emp => {
          const tasks     = donations.filter(d => d.assignedTo === emp.id);
          const completed = tasks.filter(d => d.status === 'completed').length;
          return (
            <Card key={emp.id}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center font-semibold">
                  {emp.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2)}
                </div>
                <div>
                  <p className="font-semibold">{emp.name}</p>
                  <p className="text-sm text-[var(--fg-muted)]">{emp.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-[var(--bg)] rounded-xl p-3">
                  <p className="text-xl font-bold text-[var(--info)]">{tasks.length}</p>
                  <p className="text-xs text-[var(--fg-muted)] mt-0.5">Assigned</p>
                </div>
                <div className="bg-[var(--bg)] rounded-xl p-3">
                  <p className="text-xl font-bold text-[var(--accent)]">{completed}</p>
                  <p className="text-xs text-[var(--fg-muted)] mt-0.5">Completed</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

//   Admin Restaurants                   ──
function AdminRestaurants() {
  const { restaurants, donations } = useApp();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-1">Restaurants</h2>
        <p className="text-[var(--fg-muted)] text-sm">{restaurants.length} registered restaurants</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {restaurants.map(r => {
          const total     = donations.filter(d => d.restaurantId === r.id).length;
          const completed = donations.filter(d => d.restaurantId === r.id && d.status === 'completed').length;
          return (
            <Card key={r.id}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center font-semibold text-lg">
                  🏪
                </div>
                <div>
                  <p className="font-semibold">{r.name}</p>
                  <p className="text-sm text-[var(--fg-muted)]">{r.email}</p>
                  <p className="text-sm text-[var(--fg-muted)]">{r.phone}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-[var(--bg)] rounded-xl p-3">
                  <p className="text-xl font-bold text-[var(--info)]">{total}</p>
                  <p className="text-xs text-[var(--fg-muted)] mt-0.5">Total Donations</p>
                </div>
                <div className="bg-[var(--bg)] rounded-xl p-3">
                  <p className="text-xl font-bold text-[var(--accent)]">{completed}</p>
                  <p className="text-xs text-[var(--fg-muted)] mt-0.5">Completed</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

//   Admin Dashboard (router)                 ─
export default function AdminDashboard({ page, onNavigate }) {
  if (page === 'donations')   return <AdminDonations />;
  if (page === 'employees')   return <AdminEmployees />;
  if (page === 'restaurants') return <AdminRestaurants />;
  return <AdminOverview onNavigate={onNavigate} />;
}
