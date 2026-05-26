//   Button                      
export function Button({ variant = 'primary', size = 'md', children, className = '', ...props }) {
  const base = `inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold cursor-pointer
                transition-all duration-200 border-0 font-[Space_Grotesk,sans-serif] disabled:opacity-50 disabled:cursor-not-allowed`;
  const variants = {
    primary:   'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] hover:-translate-y-px hover:shadow-[0_4px_20px_var(--accent-glow)]',
    secondary: 'bg-[var(--card)] text-[var(--fg)] border border-[var(--border)] hover:bg-[var(--card-hover)] hover:border-[var(--fg-muted)]',
    danger:    'bg-[rgba(239,68,68,0.15)] text-[var(--danger)] border border-[rgba(239,68,68,0.3)] hover:bg-[rgba(239,68,68,0.25)]',
    ghost:     'bg-transparent text-[var(--fg-muted)] hover:bg-[var(--card)] hover:text-[var(--fg)]',
  };
  const sizes = {
    sm: 'px-4 py-2 text-[13px]',
    md: 'px-6 py-3 text-[15px]',
    lg: 'px-8 py-4 text-[16px]',
  };
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
}

//   Badge                      
const badgeMap = {
  pending:   'bg-[rgba(245,158,11,0.15)]  text-[var(--warning)]',
  accepted:  'bg-[rgba(59,130,246,0.15)]  text-[var(--info)]',
  collected: 'bg-[rgba(16,185,129,0.15)]  text-[var(--accent)]',
  completed: 'bg-[rgba(16,185,129,0.25)]  text-[var(--accent)]',
  rejected:  'bg-[rgba(239,68,68,0.15)]   text-[var(--danger)]',
};

export function Badge({ status }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.5px] ${badgeMap[status] ?? badgeMap.pending}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

//   Card                       
export function Card({ children, className = '', hover = true, ...props }) {
  return (
    <div
      className={`bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 transition-all duration-300
                  ${hover ? 'hover:bg-[var(--card-hover)] hover:border-[var(--fg-muted)]' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

//   Input                      
export function Input({ label, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-slate-300">{label}</label>}
      <input
        className={`w-full px-4 py-3.5 bg-[var(--bg)] border border-[var(--border)] rounded-[10px] text-[var(--fg)]
                    text-[15px] transition-all duration-200 placeholder:text-[var(--fg-muted)]
                    focus:outline-none focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_var(--accent-glow)] ${className}`}
        {...props}
      />
    </div>
  );
}

//   Select                      
export function Select({ label, children, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-slate-300">{label}</label>}
      <select
        className={`w-full px-4 py-3.5 bg-[var(--bg)] border border-[var(--border)] rounded-[10px] text-[var(--fg)]
                    text-[15px] transition-all duration-200 focus:outline-none focus:border-[var(--accent)]
                    focus:shadow-[0_0_0_3px_var(--accent-glow)] ${className}`}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

//   Toast                      
export function Toast({ visible, message }) {
  return (
    <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300
                     ${visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
      <div className="bg-slate-800 border border-slate-700 rounded-xl px-6 py-4 shadow-2xl flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <span className="text-sm">{message}</span>
      </div>
    </div>
  );
}

//   Stat Card                      
export function StatCard({ label, value, icon, color = 'text-[var(--accent)]', delay = '' }) {
  return (
    <Card className={`animate-in ${delay}`}>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-[var(--fg-muted)] font-medium">{label}</p>
        <div className={`text-xl ${color}`}>{icon}</div>
      </div>
      <p className="text-3xl font-bold">{value}</p>
    </Card>
  );
}

//   Modal                        
export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[100]"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-[var(--bg-elevated)] border border-[var(--border)] rounded-2xl p-8 max-w-md w-[90%] animate-in">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        {children}
      </div>
    </div>
  );
}

//   Logo Icon                      
export function LogoIcon({ size = 'md' }) {
  const s = size === 'lg' ? 'w-16 h-16 rounded-2xl' : 'w-10 h-10 rounded-xl';
  const icon = size === 'lg' ? 'w-8 h-8' : 'w-5 h-5';
  return (
    <div className={`${s} bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center flex-shrink-0`}>
      <svg className={`${icon} text-white`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    </div>
  );
}

//   Background Effects                   
export function BgEffects() {
  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 20% 0%, rgba(16,185,129,0.08) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at 80% 100%, rgba(59,130,246,0.06) 0%, transparent 50%),
            #0f1419
          `,
        }}
      />
      <div className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(58,69,83,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(58,69,83,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 30%, black 0%, transparent 70%)',
        }}
      />
    </>
  );
}
