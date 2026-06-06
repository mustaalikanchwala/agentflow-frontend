import { useState, useRef, useEffect } from 'react';
import api from '../services/api';
import type { AgentRun } from '../types';

export const useAgentRun = () => {
  const [running, setRunning] = useState<boolean>(false);
  const [currentRun, setCurrentRun] = useState<AgentRun | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(0);
  const [revealComplete, setRevealComplete] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<any>(null);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const runAgent = async (prompt: string) => {
    // Reset state before running
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setRunning(true);
    setCurrentRun(null);
    setVisibleCount(0);
    setRevealComplete(false);
    setError(null);

    try {
      const response = await api.post('/agent/run', { prompt });
      const runData: AgentRun = response.data?.data || response.data;
      setCurrentRun(runData);
      setRunning(false);

      const toolCalls = runData.tool_calls || [];
      
      if (toolCalls.length === 0) {
        setRevealComplete(true);
        return;
      }

      // Start staggering the reveal of tool calls every 1.2 seconds
      let currentVisible = 0;
      intervalRef.current = setInterval(() => {
        currentVisible += 1;
        setVisibleCount(currentVisible);

        if (currentVisible >= toolCalls.length) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          setRevealComplete(true);
        }
      }, 1200);

    } catch (err: any) {
      console.error('Error running agent:', err);
      const msg = err.response?.data?.message || 'Agent execution failed. API Server may be offline.';
      setError(msg);
      setRunning(false);
    }
  };

  return {
    running,
    currentRun,
    visibleCount,
    revealComplete,
    error,
    runAgent,
    setError
  };
};
