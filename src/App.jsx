import { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Toast } from './components/UI';
import Sidebar from './components/Sidebar';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import AdminDashboard from './screens/AdminDashboard';
import RestaurantDashboard from './screens/RestaurantDashboard';
import EmployeeDashboard from './screens/EmployeeDashboard';
import './styles/global.css';

const pageTitles = {
  dashboard:   'Dashboard',
  donations:   'Donations',
  'new-donation': 'New Donation',
  employees:   'Employees',
  restaurants: 'Restaurants',
  tasks:       'My Tasks',
  completed:   'Completed Tasks',
};

function AppInner() {
  const { currentUser, toast } = useApp();
  const [authScreen, setAuthScreen] = useState('login'); // 'login' | 'signup'
  const [page, setPage]             = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ── Not logged in ─────────────────────────────────────────────────────────
  if (!currentUser) {
    if (authScreen === 'signup') {
      return <SignupScreen onGoLogin={() => setAuthScreen('login')} />;
    }
    return <LoginScreen onGoSignup={() => setAuthScreen('signup')} />;
  }

  // ── Logged in ─────────────────────────────────────────────────────────────
  const navigate = (p) => { setPage(p); setSidebarOpen(false); };

  const DashboardComponent =
    currentUser.role === 'admin'      ? AdminDashboard :
    currentUser.role === 'restaurant' ? RestaurantDashboard :
                                        EmployeeDashboard;

  return (
    <div className="min-h-screen">
      <Sidebar
        activePage={page}
        onNavigate={navigate}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="md:ml-64 min-h-screen relative z-10">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50 px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden p-2 rounded-lg hover:bg-slate-700/50 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="text-xl font-bold">{pageTitles[page] ?? 'Dashboard'}</h1>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50">
              <div className="w-2 h-2 rounded-full bg-emerald-400 pulse" />
              <span className="text-xs text-slate-400">System Active</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="p-4 md:p-8">
          <DashboardComponent page={page} onNavigate={navigate} />
        </div>
      </main>

      <Toast visible={toast.visible} message={toast.message} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
