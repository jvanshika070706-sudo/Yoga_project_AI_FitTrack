import React from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  Dumbbell, 
  Leaf, 
  AlertTriangle, 
  TrendingUp, 
  MessageSquare, 
  Utensils,
  LogOut,
  User,
  Settings,
  Menu,
  X,
  Gamepad2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './ui';
import { motion, AnimatePresence } from 'motion/react';

interface ShellProps {
  children: React.ReactNode;
  activePage: string;
  onPageChange: (page: string) => void;
  onLogout: () => void;
  userName?: string;
}

const menuItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'analyzer', icon: Activity, label: 'Health Analyzer' },
  { id: 'workout', icon: Dumbbell, label: 'Workout Planner' },
  { id: 'wellness', icon: Leaf, label: 'Yoga & Wellness' },
  { id: 'risk', icon: AlertTriangle, label: 'Risk Checker' },
  { id: 'progress', icon: TrendingUp, label: 'Progress Tracker' },
  { id: 'coach', icon: MessageSquare, label: 'AI Coach' },
  { id: 'nutrition', icon: Utensils, label: 'Nutrition Tracker' },
  { id: 'games', icon: Gamepad2, label: 'Arcade' },
  { id: 'guide', icon: MessageSquare, label: 'System Manual' },
];

export const Shell = ({ children, activePage, onPageChange, onLogout, userName }: ShellProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(window.innerWidth > 1024);

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePageChange = (page: string) => {
    onPageChange(page);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <div className="flex h-screen bg-mesh overflow-hidden relative">
      {/* Sidebar Overlay for Mobile */}
      <AnimatePresence>
        {isSidebarOpen && window.innerWidth < 1024 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ 
          width: isSidebarOpen ? 280 : (window.innerWidth < 1024 ? 0 : 80),
          x: isSidebarOpen ? 0 : (window.innerWidth < 1024 ? -280 : 0)
        }}
        className={cn(
          "glass-dark text-white flex flex-col transition-all border-r border-white/5 shadow-2xl z-50 fixed lg:relative h-full",
          !isSidebarOpen && window.innerWidth < 1024 && "pointer-events-none"
        )}
      >
        <div className="p-4 flex items-center gap-3 border-b border-white/5 h-16">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex shrink-0 items-center justify-center shadow-lg shadow-emerald-500/20">
            <Activity className="text-white w-6 h-6" />
          </div>
          {(isSidebarOpen || window.innerWidth >= 1024) && (
            <span className="text-lg font-bold tracking-tight whitespace-nowrap overflow-hidden">
              FitTrack<span className="text-emerald-400 font-black">AI</span>
            </span>
          )}
        </div>

        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handlePageChange(item.id)}
              className={cn(
                "flex items-center gap-3 w-full p-3 rounded-xl transition-all",
                activePage === item.id 
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/20" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {isSidebarOpen && <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2">
          <button 
            onClick={onLogout}
            className="flex items-center gap-3 w-full p-3 rounded-xl text-slate-400 hover:bg-red-950/30 hover:text-red-400 transition-all"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {isSidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 glass border-b border-slate-200/50 flex items-center justify-between px-6 shrink-0 relative z-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <h2 className="text-lg font-semibold text-slate-900 capitalize">
              {menuItems.find(m => m.id === activePage)?.label}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end hidden sm:flex">
              <span className="text-sm font-semibold">{userName || 'User'}</span>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest leading-none">Premium Member</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden">
              <User className="w-5 h-5 text-slate-600" />
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-6 scroll-smooth bg-mesh">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
};
