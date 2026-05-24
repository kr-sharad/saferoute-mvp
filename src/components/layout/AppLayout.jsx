import BottomNav from './BottomNav';

export default function AppLayout({ children, className = '' }) {
  return (
    <div className={`min-h-screen safe-bottom ${className}`}>
      {children}
      <BottomNav />
    </div>
  );
}
