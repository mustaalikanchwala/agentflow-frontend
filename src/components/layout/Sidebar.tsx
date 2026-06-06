import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ClipboardList, 
  Play, 
  History, 
  LogOut 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Sidebar: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Tasks', path: '/tasks', icon: ClipboardList },
    { name: 'Agent Run', path: '/agent', icon: Play },
    { name: 'Agent History', path: '/agent/history', icon: History },
  ];

  return (
    <aside className="w-64 bg-bauhaus-black h-screen border-r-4 border-bauhaus-black flex flex-col justify-between shrink-0 select-none">
      
      {/* Top Nav List */}
      <div className="flex flex-col">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => {
                const baseClass = "flex items-center gap-3 px-6 py-5 text-white font-bold uppercase tracking-wider text-sm hover:bg-bauhaus-red transition-all duration-150 border-b border-white/10";
                const activeClass = isActive 
                  ? "bg-bauhaus-red border-l-8 border-bauhaus-yellow pl-4" 
                  : "";
                return `${baseClass} ${activeClass}`;
              }}
            >
              <IconComponent className="w-5 h-5 stroke-[2.5]" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Logout Row at Bottom */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-6 py-5 text-[#ff6060] hover:text-white font-bold uppercase tracking-wider text-sm hover:bg-bauhaus-red transition-all duration-150 border-t border-white/10 focus:outline-none"
      >
        <LogOut className="w-5 h-5 stroke-[2.5]" />
        <span>Logout</span>
      </button>
    </aside>
  );
};
