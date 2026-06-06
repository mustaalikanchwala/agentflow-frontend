import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { GeometricLogo } from '../ui/GeometricLogo';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const isLanding = location.pathname === '/';

  return (
    <nav className="bg-bauhaus-white border-b-4 border-bauhaus-black relative z-40">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" onClick={() => setMobileMenuOpen(false)}>
          <GeometricLogo />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 font-bold uppercase tracking-wider text-sm">
          {user ? (
            <>
              <Link 
                to="/dashboard" 
                className={`text-bauhaus-black hover:text-bauhaus-blue transition-colors duration-150 ${location.pathname === '/dashboard' ? 'underline decoration-4 decoration-bauhaus-yellow underline-offset-8' : ''}`}
              >
                Dashboard
              </Link>
              <Link 
                to="/tasks" 
                className={`text-bauhaus-black hover:text-bauhaus-blue transition-colors duration-150 ${location.pathname === '/tasks' ? 'underline decoration-4 decoration-bauhaus-yellow underline-offset-8' : ''}`}
              >
                Tasks
              </Link>
              <Link 
                to="/agent" 
                className={`text-bauhaus-black hover:text-bauhaus-blue transition-colors duration-150 ${location.pathname === '/agent' ? 'underline decoration-4 decoration-bauhaus-yellow underline-offset-8' : ''}`}
              >
                Agent Run
              </Link>
              <div className="flex items-center gap-4">
                <span className="px-3 py-1.5 text-xs font-bold uppercase border-2 border-bauhaus-black bg-bauhaus-yellow text-bauhaus-black">
                  {user.email}
                </span>
                <Button variant="outline" size="sm" onClick={handleLogout} className="px-4 py-2 flex items-center gap-2">
                  <LogOut className="w-4 h-4 stroke-[3]" />
                  Logout
                </Button>
              </div>
            </>
          ) : (
            <>
              {isLanding ? (
                <>
                  <a href="#features" className="text-bauhaus-black hover:text-bauhaus-red transition-colors duration-150">Features</a>
                  <a href="#how-it-works" className="text-bauhaus-black hover:text-bauhaus-red transition-colors duration-150">How It Works</a>
                </>
              ) : (
                <Link to="/" className="text-bauhaus-black hover:text-bauhaus-red transition-colors duration-150">Home</Link>
              )}
              <Link to="/login" className="text-bauhaus-black hover:text-bauhaus-red transition-colors duration-150">
                Log In
              </Link>
              <Link to="/register">
                <Button variant="primary" className="px-5 py-2.5">
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-bauhaus-black focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-8 h-8 stroke-[3]" /> : <Menu className="w-8 h-8 stroke-[3]" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-bauhaus-white border-b-4 border-bauhaus-black shadow-hard-md md:hidden flex flex-col font-bold uppercase tracking-wider text-sm p-6 gap-6 z-40">
          {user ? (
            <>
              <Link 
                to="/dashboard" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-bauhaus-black hover:text-bauhaus-blue transition-colors pb-2 border-b border-bauhaus-muted"
              >
                Dashboard
              </Link>
              <Link 
                to="/tasks" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-bauhaus-black hover:text-bauhaus-blue transition-colors pb-2 border-b border-bauhaus-muted"
              >
                Tasks
              </Link>
              <Link 
                to="/agent" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-bauhaus-black hover:text-bauhaus-blue transition-colors pb-2 border-b border-bauhaus-muted"
              >
                Agent Run
              </Link>
              <div className="flex flex-col gap-4 mt-2">
                <span className="px-3 py-2 text-xs font-bold uppercase border-2 border-bauhaus-black bg-bauhaus-yellow text-bauhaus-black text-center">
                  {user.email}
                </span>
                <Button variant="outline" fullWidth onClick={handleLogout} className="flex items-center justify-center gap-2">
                  <LogOut className="w-4 h-4 stroke-[3]" />
                  Logout
                </Button>
              </div>
            </>
          ) : (
            <>
              {isLanding ? (
                <>
                  <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-bauhaus-black hover:text-bauhaus-red pb-2 border-b border-bauhaus-muted">Features</a>
                  <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="text-bauhaus-black hover:text-bauhaus-red pb-2 border-b border-bauhaus-muted">How It Works</a>
                </>
              ) : (
                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-bauhaus-black hover:text-bauhaus-red pb-2 border-b border-bauhaus-muted">Home</Link>
              )}
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="text-bauhaus-black hover:text-bauhaus-red pb-2 border-b border-bauhaus-muted">
                Log In
              </Link>
              <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="primary" fullWidth>
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};
