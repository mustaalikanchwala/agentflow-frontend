import React from 'react';

export const GeometricLogo: React.FC = () => {
  return (
    <div className="flex items-center gap-2 select-none">
      <div className="w-5 h-5 rounded-full bg-bauhaus-red border-2 border-bauhaus-black" />
      <div className="w-5 h-5 rounded-none bg-bauhaus-blue border-2 border-bauhaus-black" />
      <div className="w-5 h-5 rounded-none bg-bauhaus-yellow border-2 border-bauhaus-black rotate-45" />
      <span className="ml-1 font-black uppercase tracking-tighter text-xl text-bauhaus-black">
        AgentFlow
      </span>
    </div>
  );
};
