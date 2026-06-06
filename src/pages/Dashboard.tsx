import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Play, Clipboard, CheckSquare, Layers, Activity, AlertOctagon } from 'lucide-react';
import api from '../services/api';
import type { Task, AgentRun } from '../types';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [runs, setRuns] = useState<AgentRun[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Parallel requests to load recent tasks and agent runs
        const [tasksRes, runsRes] = await Promise.all([
          api.get('/tasks'),
          api.get('/agent/runs')
        ]);

        const tasksData = tasksRes.data?.data || (Array.isArray(tasksRes.data) ? tasksRes.data : []);
        const runsData = Array.isArray(runsRes.data) ? runsRes.data : [];

        setTasks(tasksData);
        setRuns(runsData);
      } catch (err: any) {
        console.error('Dashboard fetching error:', err);
        setError(err.response?.data?.message || 'Unable to connect to the AgentFlow API server. Please ensure the backend is running at http://localhost:3000');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Compute stat metrics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const totalRuns = runs.length;
  const activeRuns = runs.filter(r => r.status === 'pending' || r.status === 'in_progress').length;

  const recentTasks = tasks.slice(0, 5);
  const recentRuns = runs.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen bg-bauhaus-white pb-12 select-none">
      
      {/* Header Bar */}
      <div className="bg-bauhaus-yellow border-b-4 border-bauhaus-black px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-bauhaus-black/60 block mb-0.5">
            System Control
          </span>
          <h1 className="text-3xl font-black uppercase tracking-tighter text-bauhaus-black leading-none">
            Dashboard Overview
          </h1>
        </div>
        <Link to="/agent">
          <Button variant="primary" className="flex items-center gap-2 border-2">
            <Play className="w-4 h-4 fill-white stroke-none" />
            <span>Run Agent Prompt</span>
          </Button>
        </Link>
      </div>

      {/* Page Body content */}
      <div className="p-6 max-w-7xl w-full mx-auto flex flex-col gap-6">

        {/* Global Connection Error Alert */}
        {error && (
          <div className="bg-bauhaus-red text-white border-4 border-bauhaus-black p-6 shadow-hard-md animate-in fade-in duration-200">
            <div className="flex items-start gap-4">
              <AlertOctagon className="w-8 h-8 shrink-0 stroke-[3] text-bauhaus-yellow" />
              <div>
                <h3 className="text-lg font-black uppercase tracking-wider mb-1">
                  API OFFLINE DETECTED
                </h3>
                <p className="font-bold text-sm text-white/90 uppercase tracking-wide">
                  {error}
                </p>
                <div className="mt-4 flex gap-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => window.location.reload()}
                    className="bg-white text-bauhaus-black border-2 border-bauhaus-black"
                  >
                    Retry Connection
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stats Row Panel (Yellow container with white cards) */}
        <div className="bg-bauhaus-yellow border-4 border-bauhaus-black p-6 shadow-hard-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Stat 1 */}
            <Card hoverEffect={false} className="p-4 border-2 border-bauhaus-black shadow-hard-sm hover:translate-y-0" cornerShape="circle" cornerColor="red">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-bauhaus-black/60">
                  Total Tasks
                </span>
                <Clipboard className="w-5 h-5 text-bauhaus-red stroke-[2.5]" />
              </div>
              <h3 className="text-4xl font-black uppercase tracking-tighter text-bauhaus-black">
                {loading ? '...' : totalTasks}
              </h3>
            </Card>

            {/* Stat 2 */}
            <Card hoverEffect={false} className="p-4 border-2 border-bauhaus-black shadow-hard-sm hover:translate-y-0" cornerShape="square" cornerColor="blue">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-bauhaus-black/60">
                  Completed
                </span>
                <CheckSquare className="w-5 h-5 text-bauhaus-blue stroke-[2.5]" />
              </div>
              <h3 className="text-4xl font-black uppercase tracking-tighter text-bauhaus-black">
                {loading ? '...' : completedTasks}
              </h3>
            </Card>

            {/* Stat 3 */}
            <Card hoverEffect={false} className="p-4 border-2 border-bauhaus-black shadow-hard-sm hover:translate-y-0" cornerShape="rotated-square" cornerColor="yellow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-bauhaus-black/60">
                  Active Runs
                </span>
                <Activity className="w-5 h-5 text-bauhaus-yellow stroke-[2.5]" />
              </div>
              <h3 className="text-4xl font-black uppercase tracking-tighter text-bauhaus-black">
                {loading ? '...' : activeRuns}
              </h3>
            </Card>

            {/* Stat 4 */}
            <Card hoverEffect={false} className="p-4 border-2 border-bauhaus-black shadow-hard-sm hover:translate-y-0" cornerShape="circle" cornerColor="black">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-bauhaus-black/60">
                  Total Runs
                </span>
                <Layers className="w-5 h-5 text-bauhaus-black stroke-[2.5]" />
              </div>
              <h3 className="text-4xl font-black uppercase tracking-tighter text-bauhaus-black">
                {loading ? '...' : totalRuns}
              </h3>
            </Card>

          </div>
        </div>

        {/* Content Split: Tasks and Runs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          
          {/* Left Column: Recent Tasks */}
          <Card hoverEffect={false} cornerShape="square" cornerColor="blue" className="border-4 border-bauhaus-black p-6">
            <div className="flex items-center justify-between border-b-2 border-bauhaus-black pb-4 mb-4">
              <h2 className="text-xl font-bold uppercase tracking-tight text-bauhaus-black">
                Recent Tasks
              </h2>
              <Link to="/tasks" className="text-xs font-bold uppercase tracking-wider text-bauhaus-blue hover:text-bauhaus-red hover:underline">
                View All
              </Link>
            </div>

            {loading ? (
              <div className="py-8 text-center text-xs font-bold uppercase tracking-widest text-bauhaus-black/50 animate-pulse">
                Fetching Tasks...
              </div>
            ) : recentTasks.length === 0 ? (
              <div className="py-8 text-center text-xs font-bold uppercase tracking-widest text-bauhaus-black/50">
                No recent tasks found.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left font-medium text-sm">
                  <thead>
                    <tr className="border-b border-bauhaus-black/20 text-xs font-bold uppercase text-bauhaus-black/60">
                      <th className="py-3 px-2">Title</th>
                      <th className="py-3 px-2">Priority</th>
                      <th className="py-3 px-2 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentTasks.map(task => (
                      <tr 
                        key={task.id} 
                        onClick={() => navigate('/tasks')}
                        className="border-b border-bauhaus-black/10 hover:bg-bauhaus-muted cursor-pointer transition-colors duration-150"
                      >
                        <td className="py-3 px-2 font-bold text-bauhaus-black uppercase truncate max-w-[150px]">
                          {task.title}
                        </td>
                        <td className="py-3 px-2">
                          <span className={`text-xs font-bold uppercase tracking-wider ${task.priority === 'high' ? 'text-bauhaus-red' : task.priority === 'medium' ? 'text-bauhaus-blue' : 'text-bauhaus-black/60'}`}>
                            {task.priority}
                          </span>
                        </td>
                        <td className="py-3 px-2 text-right">
                          <Badge status={task.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>

          {/* Right Column: Recent Runs */}
          <Card hoverEffect={false} cornerShape="circle" cornerColor="red" className="border-4 border-bauhaus-black p-6">
            <div className="flex items-center justify-between border-b-2 border-bauhaus-black pb-4 mb-4">
              <h2 className="text-xl font-bold uppercase tracking-tight text-bauhaus-black">
                Recent Agent Runs
              </h2>
              <Link to="/agent/history" className="text-xs font-bold uppercase tracking-wider text-bauhaus-blue hover:text-bauhaus-red hover:underline">
                View History
              </Link>
            </div>

            {loading ? (
              <div className="py-8 text-center text-xs font-bold uppercase tracking-widest text-bauhaus-black/50 animate-pulse">
                Fetching Runs...
              </div>
            ) : recentRuns.length === 0 ? (
              <div className="py-8 text-center text-xs font-bold uppercase tracking-widest text-bauhaus-black/50">
                No recent runs recorded.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {recentRuns.map(run => (
                  <div 
                    key={run.id}
                    onClick={() => navigate('/agent/history')}
                    className="border-2 border-bauhaus-black p-4 bg-bauhaus-white hover:bg-bauhaus-muted cursor-pointer transition-all duration-150 shadow-hard-sm"
                  >
                    <span className="text-[9px] font-bold text-bauhaus-black/40 block uppercase mb-1">
                      {new Date(run.createdAt).toLocaleDateString()}
                    </span>
                    <h4 className="font-bold text-xs uppercase tracking-tight text-bauhaus-black line-clamp-2 mb-2">
                      "{run.prompt}"
                    </h4>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-bauhaus-black/10">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-bauhaus-black/60">
                        {run.tool_calls?.length || 0} Tools
                      </span>
                      <Badge status={run.status} className="px-2 py-0.5 text-[9px] tracking-wider" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

        </div>

      </div>
    </div>
  );
};
