import React, { useState } from 'react';
import { useAgentRun } from '../hooks/useAgentRun';
import { Button } from '../components/ui/Button';
import { ToolCallChain } from '../components/agent/ToolCallChain';
import { Terminal, AlertOctagon, HelpCircle } from 'lucide-react';

export const AgentRun: React.FC = () => {
  const { 
    running, 
    currentRun, 
    visibleCount, 
    revealComplete, 
    error, 
    runAgent, 
    setError 
  } = useAgentRun();

  const [prompt, setPrompt] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    setError(null);

    if (!prompt.trim()) {
      setValidationError('PROMPT CONSTRUCT CANNOT BE EMPTY. ENTER A MANUAL COMMAND.');
      return;
    }

    runAgent(prompt);
  };

  const activeError = validationError || error;

  return (
    <div className="flex flex-col min-h-screen bg-bauhaus-white select-none">
      
      {/* Header Bar */}
      <div className="bg-bauhaus-white border-b-4 border-bauhaus-black px-6 py-6 flex items-center justify-between shrink-0">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-bauhaus-black/60 block mb-0.5">
            Operational
          </span>
          <h1 className="text-3xl font-black uppercase tracking-tighter text-bauhaus-black leading-none">
            Agent Prompt Terminal
          </h1>
        </div>
      </div>

      {/* Main Column Split */}
      <div className="flex-1 flex flex-col lg:flex-row border-b-4 border-bauhaus-black overflow-hidden">
        
        {/* Left Panel: Prompt Setup (60%) */}
        <div className="w-full lg:w-[60%] p-6 lg:p-8 flex flex-col justify-between bg-dot-grid border-b-4 lg:border-b-0 lg:border-r-4 border-bauhaus-black overflow-y-auto">
          
          <div className="flex flex-col gap-6">
            
            {/* Header info */}
            <div>
              <span className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-bauhaus-red mb-2">
                <Terminal className="w-4 h-4" />
                Instructional Input
              </span>
              <h2 className="text-2xl font-black uppercase tracking-tighter text-bauhaus-black">
                Deploy Automation Instruction
              </h2>
              <p className="text-xs font-medium text-bauhaus-black/70 mt-1 leading-relaxed max-w-xl uppercase">
                Write a declarative prompt specifying task modifications, search parameters, or updates. The AI agent will automatically identify and chain the correct tools to reconcile database entities.
              </p>
            </div>

            {/* Error alerts */}
            {activeError && (
              <div className="bg-bauhaus-red text-white border-2 border-bauhaus-black p-4 shadow-hard-sm flex items-start gap-3 rounded-none animate-in slide-in-from-top-2 duration-150">
                <AlertOctagon className="w-5 h-5 shrink-0 stroke-[3]" />
                <div>
                  <span className="text-xs font-black uppercase tracking-widest block mb-0.5">
                    Terminal Reject
                  </span>
                  <p className="text-xs font-bold uppercase tracking-wide leading-tight text-white/90">
                    {activeError}
                  </p>
                </div>
              </div>
            )}

            {/* Prompt Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col">
                <label className="text-xs font-bold uppercase tracking-widest mb-2 text-bauhaus-black">
                  Agent Instruction String
                </label>
                <textarea
                  className="w-full border-2 border-bauhaus-black rounded-none px-4 py-4 font-mono text-sm bg-white focus:outline-none focus:border-bauhaus-blue focus:shadow-[3px_3px_0px_0px_#1040C0] transition-all duration-150 min-h-[160px]"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., Scan tasks list, locate tasks marked pending that have high priority, and promote them to in_progress."
                  disabled={running}
                />
              </div>

              <Button 
                type="submit" 
                variant="primary" 
                fullWidth 
                className="py-4"
                disabled={running}
              >
                {running ? 'TRANSMITTING COMMAND...' : 'RUN AGENT CONSOLE'}
              </Button>
            </form>
          </div>

          {/* Quick Ideas Section */}
          <div className="mt-8 border-t-2 border-bauhaus-black/20 pt-6">
            <span className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-bauhaus-black/60 mb-3">
              <HelpCircle className="w-4 h-4" />
              Example Instructions
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Find any task containing 'database migration' and mark it completed.",
                "Verify task queue. Delete all tasks marked failed.",
                "Review pending queues. Set medium priority on all items.",
                "Locate task with title 'Vite build' and update description to 'Verified success'."
              ].map((ex, idx) => (
                <button
                  key={idx}
                  onClick={() => !running && setPrompt(ex)}
                  className="text-left bg-white border border-bauhaus-black px-4 py-3 text-xs font-bold uppercase tracking-wide text-bauhaus-black hover:bg-bauhaus-muted hover:-translate-y-0.5 transition-all duration-150 shadow-hard-sm"
                  disabled={running}
                >
                  "{ex}"
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Panel: Tool Execution Pipeline (40%) */}
        <div className="w-full lg:w-[40%] min-h-[400px] lg:h-auto flex flex-col justify-stretch">
          {running ? (
            
            /* Loading Panel */
            <div className="flex-1 bg-bauhaus-black text-white flex flex-col items-center justify-center p-8 relative">
              
              {/* Rotating sequence squares */}
              <div className="flex gap-6 mb-8 select-none">
                <div className="w-10 h-10 border-2 border-white animate-bauhaus-square-1" />
                <div className="w-10 h-10 border-2 border-white animate-bauhaus-square-2" />
                <div className="w-10 h-10 border-2 border-white animate-bauhaus-square-3" />
              </div>

              <div className="text-center select-none">
                <h3 className="text-2xl font-black uppercase tracking-widest text-bauhaus-red animate-blink">
                  AGENT RUNNING...
                </h3>
                <p className="text-xs font-mono tracking-widest text-bauhaus-muted uppercase mt-2">
                  Solving prompt instructions
                </p>
                <span className="text-[10px] font-mono text-white/30 uppercase mt-4 block">
                  Compiling pipeline channels
                </span>
              </div>

            </div>
          ) : (
            /* Completed Tool Output Timeline Component */
            <div className="flex-1">
              <ToolCallChain 
                toolCalls={currentRun?.tool_calls || []}
                visibleCount={visibleCount}
                result={currentRun?.result}
                isComplete={revealComplete}
                status={currentRun?.status || ''}
              />
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
