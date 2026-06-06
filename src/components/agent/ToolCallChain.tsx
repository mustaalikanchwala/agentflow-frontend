import React from 'react';
import type { ToolCall } from '../../types';

interface ToolCallChainProps {
  toolCalls: ToolCall[];
  visibleCount: number;
  result?: string;
  isComplete: boolean;
  status: string;
}

export const ToolCallChain: React.FC<ToolCallChainProps> = ({
  toolCalls,
  visibleCount,
  result,
  isComplete,
  status
}) => {
  const activeCalls = toolCalls.slice(0, visibleCount);

  return (
    <div className="bg-bauhaus-black text-white p-6 h-full flex flex-col overflow-y-auto relative select-none">
      <div className="border-b-2 border-white/20 pb-4 mb-6">
        <h3 className="text-lg font-black uppercase tracking-wider text-bauhaus-yellow">
          Assembly Line: Tool Chain
        </h3>
        <p className="text-xs text-bauhaus-muted mt-1 uppercase tracking-widest">
          Autonomously Executing Commands
        </p>
      </div>

      {activeCalls.length === 0 && !isComplete && (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-bauhaus-muted">
          <div className="w-12 h-12 border-2 border-dashed border-white/30 mb-4 animate-spin rounded-none" />
          <span className="text-sm font-bold uppercase tracking-wider">Awaiting Tool Activations...</span>
        </div>
      )}

      {/* Tool Chain List */}
      <div className="flex-grow flex flex-col relative pl-4">
        {/* Timeline Connecting Vertical Line */}
        {activeCalls.length > 1 && (
          <div className="absolute left-[7px] top-[15px] bottom-[30px] w-0.5 bg-white/20" />
        )}

        {activeCalls.map((call, idx) => {
          // Parse JSON formatted input or leave as string
          let formattedInput = call.input;
          try {
            const parsed = JSON.parse(call.input);
            formattedInput = JSON.stringify(parsed, null, 2);
          } catch (e) {
            // Keep original string if not valid JSON
          }

          return (
            <div 
              key={call.id || idx} 
              className="mb-8 border-l-4 border-bauhaus-yellow pl-4 relative animate-in slide-in-from-left duration-300"
            >
              {/* Timeline dot */}
              <div className="absolute left-[-11px] top-1.5 w-3 h-3 rounded-full bg-bauhaus-yellow border-2 border-bauhaus-black" />

              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="bg-bauhaus-blue text-white px-2 py-1 text-xs font-bold uppercase tracking-widest border border-white/10">
                  {call.name}
                </span>
                <span className="text-[10px] text-white/40 font-mono">
                  {new Date(call.timestamp).toLocaleTimeString()}
                </span>
              </div>

              {/* Input Box */}
              <div className="mb-2 bg-bauhaus-white/5 border border-white/10 p-3 font-mono text-xs text-bauhaus-muted overflow-x-auto max-h-40 rounded-none">
                <span className="text-bauhaus-yellow font-bold text-[10px] uppercase block mb-1">ARGS:</span>
                <pre className="whitespace-pre-wrap">{formattedInput}</pre>
              </div>

              {/* Output Summary */}
              <div className="text-sm text-white/90 leading-relaxed pl-1">
                <span className="text-bauhaus-blue font-bold text-[10px] uppercase block mb-0.5">RESULT:</span>
                <p className="bg-white/5 px-3 py-2 border border-white/10 text-xs font-mono">{call.output}</p>
              </div>
            </div>
          );
        })}

        {/* Final Result Card */}
        {isComplete && result && visibleCount >= toolCalls.length && (
          <div className="mt-4 bg-bauhaus-red text-white border-2 border-bauhaus-black p-5 shadow-hard-sm animate-in slide-in-from-bottom-4 duration-300">
            <span className="text-xs font-black uppercase tracking-widest text-bauhaus-yellow block mb-2">
              Final Agent Output
            </span>
            <p className="text-sm font-bold leading-relaxed whitespace-pre-wrap uppercase">
              {result}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3 text-[10px] font-mono text-white/60 uppercase">
              <span>Status: {status}</span>
              <span>Process Finished</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
