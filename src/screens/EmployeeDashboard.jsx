import { useApp } from "../context/AppContext";
import { Badge, Button, Card, StatCard } from '../components/UI';

//   Employee Overview                    
function EmployeeOverview({ onNavigate }) {
  const { donations, currentUser } = useApp();
  const mine = donations.filter(d => d.assignedTo === currentUser.id);

  const stats = {
    total:     mine.length,
    accepted:  mine.filter(d => d.status === 'accepted').length,
    collected: mine.filter(d => d.status === 'collected').length,
    completed: mine.filter(d => d.status === 'completed').length,
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-1">My Dashboard</h2>
        <p className="text-[var(--fg-muted)] text-sm">Track your assigned collection tasks</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Tasks"     value={stats.total}     icon="📋" delay="animate-delay-1" />
        <StatCard label="Accepted"        value={stats.accepted}  icon="👍" color="text-[var(--info)]"    delay="animate-delay-2" />
        <StatCard label="In Collection"   value={stats.collected} icon="🚚" color="text-[var(--warning)]" delay="animate-delay-3" />
        <StatCard label="Completed"       value={stats.completed} icon="✅" color="text-[var(--accent)]"  delay="animate-delay-4" />
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Active Tasks</h3>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('tasks')}>View All →</Button>
        </div>
        {mine.filter(d => d.status !== 'completed').length === 0 ? (
          <div className="text-center py-12">
            <p className="text-4xl mb-3">🎉</p>
            <p className="text-[var(--fg-muted)] text-sm">No active tasks. Check back later!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {mine.filter(d => d.status !== 'completed').slice(0, 3).map(d => (
              <div key={d.id} className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                <div>
                  <p className="font-medium text-sm">{d.restaurantName}</p>
                  <p className="text-xs text-[var(--fg-muted)]">{d.foodType} · {d.quantity}</p>
                </div>
                <Badge status={d.status} />
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

//   My Tasks                       
function MyTasks() {
  const { donations, currentUser, updateDonationStatus, showToast } = useApp();
  const tasks = donations.filter(d => d.assignedTo === currentUser.id && d.status !== 'completed');

  const advance = (d) => {
    const next = d.status === 'accepted' ? 'collected' : 'completed';
    updateDonationStatus(d.id, next);
    showToast(next === 'collected' ? 'Marked as collected!' : 'Task completed! 🎉');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-1">My Tasks</h2>
        <p className="text-[var(--fg-muted)] text-sm">{tasks.length} active task(s)</p>
      </div>

      {tasks.length === 0 ? (
        <Card className="text-center py-16">
          <p className="text-4xl mb-3">✅</p>
          <p className="text-[var(--fg-muted)]">No active tasks — you're all caught up!</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {tasks.map(d => (
            <Card key={d.id}>
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3 flex-wrap">
                    <p className="font-semibold">{d.restaurantName}</p>
                    <Badge status={d.status} />
                  </div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
                    <p><span className="text-[var(--fg-muted)]">Food:</span> {d.foodType}</p>
                    <p><span className="text-[var(--fg-muted)]">Qty:</span> {d.quantity}</p>
                    <p className="col-span-2"><span className="text-[var(--fg-muted)]">Expiry:</span> {new Date(d.expiryTime).toLocaleString()}</p>
                    {d.notes && <p className="col-span-2 text-[var(--fg-muted)] italic">"{d.notes}"</p>}
                  </div>
                </div>
                <div className="flex sm:flex-col gap-2">
                  {d.status === 'accepted' && (
                    <Button size="sm" variant="primary" onClick={() => advance(d)}>Mark Collected</Button>
                  )}
                  {d.status === 'collected' && (
                    <Button size="sm" variant="primary" onClick={() => advance(d)}>Mark Completed</Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

//   Completed Tasks                     
function CompletedTasks() {
  const { donations, currentUser } = useApp();
  const completed = donations.filter(d => d.assignedTo === currentUser.id && d.status === 'completed');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-1">Completed Tasks</h2>
        <p className="text-[var(--fg-muted)] text-sm">{completed.length} completed</p>
      </div>
      {completed.length === 0 ? (
        <Card className="text-center py-16">
          <p className="text-4xl mb-3">📋</p>
          <p className="text-[var(--fg-muted)]">No completed tasks yet.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {completed.map(d => (
            <Card key={d.id} className="flex items-center gap-4 opacity-80">
              <div className="flex-1">
                <div className="flex items-center gap-3 flex-wrap mb-1">
                  <p className="font-medium">{d.restaurantName}</p>
                  <Badge status={d.status} />
                </div>
                <p className="text-sm text-[var(--fg-muted)]">{d.foodType} · {d.quantity}</p>
              </div>
              <p className="text-xs text-[var(--fg-muted)] whitespace-nowrap">{new Date(d.createdAt).toLocaleDateString()}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

//   Router                        
export default function EmployeeDashboard({ page, onNavigate }) {
  if (page === 'tasks')     return <MyTasks />;
  if (page === 'completed') return <CompletedTasks />;
  return <EmployeeOverview onNavigate={onNavigate} />;
}
