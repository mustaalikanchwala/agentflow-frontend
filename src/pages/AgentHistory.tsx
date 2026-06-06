import React, { useEffect, useState } from 'react';
import api from '../services/api';
import type { AgentRun } from '../types';
import { AgentRunCard } from '../components/agent/AgentRunCard';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { Play, History, AlertOctagon } from 'lucide-react';

export const AgentHistory: React.FC = () => {
  const [runs, setRuns] = useState<AgentRun[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHistory = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/agent/runs');
      const payload = response.data?.data || response.data;
      const data = Array.isArray(payload) ? payload : [];
      setRuns(data);
    } catch (err: any) {
      console.error('History fetching error:', err);
      setError(err.response?.data?.message || 'Could not connect to database. Make sure local backend is active at port 3000.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-bauhaus-white pb-12 select-none">
      
      {/* Page Header Bar */}
      <div className="bg-bauhaus-white border-b-4 border-bauhaus-black px-6 py-6 flex items-center justify-between shrink-0">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-bauhaus-black/60 block mb-0.5">
            Logs & Auditing
          </span>
          <h1 className="text-3xl font-black uppercase tracking-tighter text-bauhaus-black leading-none">
            Agent Execution Logs
          </h1>
        </div>
      </div>

      {/* Main Container */}
      <div className="p-6 max-w-4xl w-full mx-auto flex flex-col gap-6">

        {/* Server Connection Error Alert */}
        {error && (
          <div className="bg-bauhaus-red text-white border-4 border-bauhaus-black p-5 shadow-hard-sm animate-in fade-in duration-200">
            <div className="flex items-start gap-3">
              <AlertOctagon className="w-6 h-6 shrink-0 stroke-[3]" />
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest block mb-0.5">
                  Audits Unavailable
                </h3>
                <p className="text-xs font-bold uppercase tracking-wide">
                  {error}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Page content */}
        {loading && runs.length === 0 ? (
          <div className="text-center py-16 flex flex-col items-center gap-4">
            <div className="flex gap-4">
              <div className="w-6 h-6 bg-bauhaus-black border border-bauhaus-black animate-bauhaus-square-1" />
              <div className="w-6 h-6 bg-bauhaus-black border border-bauhaus-black animate-bauhaus-square-2" />
              <div className="w-6 h-6 bg-bauhaus-black border border-bauhaus-black animate-bauhaus-square-3" />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-bauhaus-black/40 animate-pulse mt-2">
              Extracting Audit History...
            </h3>
          </div>
        ) : runs.length === 0 ? (
          <Card hoverEffect={false} cornerShape="circle" cornerColor="red" className="text-center py-16 border-4">
            <History className="w-12 h-12 text-bauhaus-red stroke-[2.5] mx-auto mb-4" />
            <h3 className="text-2xl font-black uppercase tracking-tighter text-bauhaus-black mb-2">
              History Log Empty
            </h3>
            <p className="text-sm font-bold text-bauhaus-black/60 uppercase tracking-widest max-w-md mx-auto mb-6">
              You haven't run any AI agent commands yet. Submit your first instructions inside the prompt terminal.
            </p>
            <Link to="/agent">
              <Button variant="primary" className="flex items-center gap-2 mx-auto">
                <Play className="w-4 h-4 fill-white stroke-none" />
                <span>Open Terminal</span>
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="flex flex-col">
            <div className="mb-4 text-xs font-bold uppercase tracking-wider text-bauhaus-black/50 pl-1">
              Showing {runs.length} Compiled Runs
            </div>
            {runs.map((run) => (
              <AgentRunCard key={run.id} run={run} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
