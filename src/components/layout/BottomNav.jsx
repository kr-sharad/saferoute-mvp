import { NavLink } from 'react-router-dom';

const tabs = [
  { to: '/home', label: 'Map', icon: '🗺️' },
  { to: '/feed', label: 'Feed', icon: '📋' },
  { to: '/report', label: 'Report', icon: '⚠️' },
  { to: '/journey', label: 'Journey', icon: '🚶' },
  { to: '/profile', label: 'Profile', icon: '👤' },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[1000] border-t border-slate-700/80 bg-navy-900/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-1">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              `flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 px-1 py-2 text-xs font-medium transition ${
                isActive ? 'text-accent-light' : 'text-slate-400 hover:text-slate-200'
              }`
            }
          >
            <span className="text-xl leading-none" aria-hidden>
              {tab.icon}
            </span>
            <span>{tab.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
