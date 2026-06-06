import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-bauhaus-white flex flex-col items-center justify-center bg-dot-grid">
        <div className="flex gap-4 mb-6">
          <div className="w-8 h-8 bg-bauhaus-black border-2 border-bauhaus-black animate-bauhaus-square-1" />
          <div className="w-8 h-8 bg-bauhaus-black border-2 border-bauhaus-black animate-bauhaus-square-2" />
          <div className="w-8 h-8 bg-bauhaus-black border-2 border-bauhaus-black animate-bauhaus-square-3" />
        </div>
        <h2 className="text-xl font-black uppercase tracking-widest text-bauhaus-black animate-pulse">
          LOADING SESSION...
        </h2>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};
