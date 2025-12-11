import React from 'react';
import { LayoutDashboard, Receipt, PieChart, Wallet, Settings, LogOut, ChevronRight } from 'lucide-react';

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, onNavigate }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
    { id: 'categories', label: 'Categories', icon: Wallet },
    { id: 'reports', label: 'Reports', icon: PieChart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 h-full bg-surface-light dark:bg-surface-dark border-r border-gray-200 dark:border-gray-800 shrink-0">
      <div className="p-6 flex flex-col gap-8 h-full">
        {/* User Profile */}
        <div className="flex items-center gap-3">
          <div 
            className="bg-center bg-no-repeat bg-cover rounded-full h-10 w-10 shrink-0 border-2 border-primary" 
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBc3P3QWxQOhRgegtioWqkU8e1fJVTNwNhyMvWlus3E1by9OuhzOUA7z9Fuo-GdB9uEL0NRJarAK4JVBQy1o8cyn5NpzgLNCQVVP_YH1Cjyi3e6E_7vuZUXOaA0OTtp_rky6Ich14Bp7Ti7PfFAPheAgD5zBfrfiE6Lg5oURicsLTVcHlFBeoL7l0zInL7aUxB0I-kzhP6KO2G5t89Hw0NvgyWw7Tqfl7rPa2qfn43tb6K5K1un7o3YIEXo6B_VGjq_UGQqCz2yKLjM")' }}
          ></div>
          <div className="flex flex-col overflow-hidden">
            <h1 className="text-sm font-bold truncate text-slate-900 dark:text-white">Alex Smith</h1>
            <p className="text-slate-500 dark:text-slate-400 text-xs truncate">alex@example.com</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group w-full text-left ${
                  isActive 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-primary' : 'group-hover:text-slate-900 dark:group-hover:text-white'} />
                <span className={`text-sm font-medium ${isActive ? '' : 'group-hover:text-slate-900 dark:group-hover:text-white'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Upgrade Card */}
        <div className="mt-auto">
          <div className="bg-gradient-to-br from-primary to-blue-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium opacity-80">Pro Plan</span>
              <div className="h-4 w-4 rounded-full bg-white/20 flex items-center justify-center">
                 <span className="text-[10px]">★</span>
              </div>
            </div>
            <p className="text-xs opacity-90 mb-3">Upgrade to manage multi-currency accounts.</p>
            <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded text-xs font-bold transition-colors">
              Upgrade Now
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
