import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { GeometricLogo } from '../ui/GeometricLogo';

export const DashboardLayout: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-bauhaus-white relative">
      
      {/* Desktop Sidebar (Always visible on md and up) */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-bauhaus-black/60" 
            onClick={() => setMobileMenuOpen(false)}
          />
          {/* Drawer container */}
          <div className="relative z-10 w-64 h-full animate-in slide-in-from-left duration-200">
            <Sidebar />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-5 right-[-50px] text-white bg-bauhaus-black border-2 border-white p-2 rounded-none focus:outline-none"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 stroke-[3]" />
            </button>
          </div>
        </div>
      )}

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Mobile Header Bar */}
        <header className="md:hidden h-16 bg-bauhaus-white border-b-4 border-bauhaus-black flex items-center justify-between px-6 shrink-0 z-30">
          <GeometricLogo />
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="text-bauhaus-black focus:outline-none"
            aria-label="Open sidebar"
          >
            <Menu className="w-8 h-8 stroke-[3]" />
          </button>
        </header>

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto bg-dot-grid">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
