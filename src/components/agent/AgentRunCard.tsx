import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Play, Calendar } from 'lucide-react';
import type { AgentRun } from '../../types';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ToolCallChain } from './ToolCallChain';

interface AgentRunCardProps {
  run: AgentRun;
}

export const AgentRunCard: React.FC<AgentRunCardProps> = ({ run }) => {
  const [expanded, setExpanded] = useState(false);

  // Status-to-color mapping for left indicator bar
  const statusColorMap = {
    pending: 'bg-bauhaus-yellow',
    in_progress: 'bg-bauhaus-blue',
    completed: 'bg-bauhaus-black',
    failed: 'bg-bauhaus-red',
  };

  const accentColor = statusColorMap[run.status] || 'bg-bauhaus-muted';
  const toolCount = run.tool_calls?.length || 0;
  const formattedDate = new Date(run.createdAt).toLocaleString();

  return (
    <div className="mb-6 w-full">
      <Card 
        cornerShape="square" 
        cornerColor={run.status === 'completed' ? 'black' : run.status === 'failed' ? 'red' : 'yellow'}
        className="p-0 border-4 border-bauhaus-black shadow-hard-md bg-white hover:translate-y-0 relative overflow-hidden"
        hoverEffect={false}
      >
        <div className="flex flex-col md:flex-row md:items-stretch min-h-[100px]">
          
          {/* Status Indicator Bar */}
          <div className={`w-full md:w-3 h-3 md:h-auto shrink-0 ${accentColor}`} />

          {/* Card Body */}
          <div className="flex-1 p-5 flex flex-col justify-between gap-4">
            
            {/* Prompt Line */}
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-bauhaus-muted block mb-1">
                Prompt
              </span>
              <p className="font-bold text-base text-bauhaus-black leading-tight uppercase line-clamp-2">
                "{run.prompt}"
              </p>
            </div>

            {/* Bottom metadata */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider text-bauhaus-black/60">
              <Badge status={run.status} />
              
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 stroke-[2.5]" />
                {formattedDate}
              </span>

              <span className="flex items-center gap-1.5">
                <Play className="w-4 h-4 stroke-[2.5]" />
                {toolCount} {toolCount === 1 ? 'Tool Call' : 'Tool Calls'}
              </span>
            </div>
          </div>

          {/* Action Right Area */}
          <div className="flex md:flex-col items-center justify-end p-4 border-t md:border-t-0 md:border-l border-bauhaus-black/10">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-2 bg-bauhaus-yellow text-bauhaus-black border-2 border-bauhaus-black shadow-hard-sm px-4 py-2 font-black uppercase tracking-widest text-xs hover:bg-[#d8a810] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none select-none transition-all focus:outline-none"
            >
              {expanded ? (
                <>
                  <ChevronUp className="w-4 h-4 stroke-[3]" />
                  <span>Hide Details</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4 stroke-[3]" />
                  <span>Reveal Chain</span>
                </>
              )}
            </button>
          </div>

        </div>

        {/* Expanded tool call chain inline view */}
        {expanded && (
          <div className="border-t-4 border-bauhaus-black max-h-[500px] overflow-hidden">
            <ToolCallChain 
              toolCalls={run.tool_calls || []}
              visibleCount={toolCount}
              result={run.result}
              isComplete={run.status !== 'pending' && run.status !== 'in_progress'}
              status={run.status}
            />
          </div>
        )}
      </Card>
    </div>
  );
};
