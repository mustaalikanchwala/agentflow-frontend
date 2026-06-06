import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { GeometricLogo } from '../components/ui/GeometricLogo';
import { AlertCircle } from 'lucide-react';

export const Login: React.FC = () => {
  const { user, login, error, setError } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  // Clear errors on mount
  useEffect(() => {
    setError(null);
    setFormError('');
  }, [setError]);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setError(null);

    if (!email || !password) {
      setFormError('Please enter both email and password.');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      // Handled by context state
    } finally {
      setLoading(false);
    }
  };

  const activeError = formError || error;

  return (
    <div className="min-h-screen w-screen flex flex-col md:flex-row overflow-hidden bg-bauhaus-white">
      
      {/* Left Panel (40% on Desktop) */}
      <div className="w-full md:w-[40%] bg-bauhaus-blue p-8 lg:p-12 flex flex-col justify-between border-b-4 md:border-b-0 md:border-r-4 border-bauhaus-black relative min-h-[250px] select-none">
        
        {/* Top Header Logo */}
        <Link to="/" className="inline-block bg-white p-3 border-2 border-bauhaus-black shadow-hard-sm self-start">
          <GeometricLogo />
        </Link>

        {/* Middle Graphic */}
        <div className="my-8 relative w-48 h-48 self-center flex items-center justify-center">
          {/* Yellow Circle */}
          <div className="absolute w-40 h-40 rounded-full bg-bauhaus-yellow border-4 border-bauhaus-black shadow-hard-sm" />
          {/* White Rotated Square */}
          <div className="absolute w-32 h-32 bg-white border-4 border-bauhaus-black rotate-12 flex items-center justify-center shadow-hard-md">
            <div className="w-8 h-8 bg-bauhaus-red border-2 border-bauhaus-black rounded-none" />
          </div>
        </div>

        {/* Bottom Tagline */}
        <div className="text-white text-xs font-black uppercase tracking-widest leading-relaxed">
          <span>AgentFlow System Terminal // 01</span>
        </div>
      </div>

      {/* Right Panel (60% on Desktop) */}
      <div className="w-full md:w-[60%] flex items-center justify-center p-8 lg:p-16 overflow-y-auto bg-dot-grid">
        <div className="w-full max-w-md bg-white border-4 border-bauhaus-black p-8 shadow-hard-lg">
          
          <div className="mb-8 select-none">
            <span className="text-xs font-black uppercase tracking-widest text-bauhaus-red block mb-1">
              Welcome Back
            </span>
            <h2 className="text-4xl font-black uppercase tracking-tighter text-bauhaus-black">
              System Access
            </h2>
          </div>

          {/* Custom Bauhaus Error Panel */}
          {activeError && (
            <div className="bg-bauhaus-red text-white border-2 border-bauhaus-black p-4 shadow-hard-sm mb-6 flex items-start gap-3 rounded-none animate-in slide-in-from-top-2 duration-150">
              <AlertCircle className="w-5 h-5 shrink-0 stroke-[3]" />
              <div>
                <span className="text-xs font-black uppercase tracking-widest block mb-0.5">
                  Access Denied
                </span>
                <p className="text-xs font-bold uppercase tracking-wide leading-tight text-white/90">
                  {activeError}
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col">
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="operator@agentflow.io"
              disabled={loading}
              error={email && !email.includes('@') ? 'Enter a valid email' : undefined}
            />

            <Input
              label="System Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              disabled={loading}
            />

            <Button 
              type="submit" 
              variant="primary" 
              fullWidth 
              className="mt-4 py-4"
              disabled={loading}
            >
              {loading ? 'Authorizing Access...' : 'Sign In'}
            </Button>
          </form>

          {/* Footer Redirect */}
          <div className="mt-8 border-t-2 border-bauhaus-muted pt-6 text-center select-none">
            <p className="text-xs font-bold uppercase tracking-wider text-bauhaus-black/60">
              Need System Credentials?{' '}
              <Link 
                to="/register" 
                className="text-bauhaus-blue hover:text-bauhaus-red hover:underline underline-offset-4 decoration-2"
              >
                Register Account
              </Link>
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};
