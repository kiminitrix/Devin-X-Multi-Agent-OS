
import React, { useRef, useEffect } from 'react';
import { AgentLog, AgentRole } from '../types';
import { AGENT_CONFIGS } from '../constants';

interface AgentLogViewerProps {
  logs: AgentLog[];
}

const AgentLogViewer: React.FC<AgentLogViewerProps> = ({ logs }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  if (logs.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-zinc-600 space-y-4">
        <div className="w-16 h-16 rounded-full border-2 border-dashed border-zinc-800 flex items-center justify-center">
          <i className="fas fa-terminal text-2xl"></i>
        </div>
        <p className="text-sm font-mono tracking-tight">System initialized. Awaiting task deployment...</p>
      </div>
    );
  }

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-zinc-950">
      {logs.map((log) => {
        const config = AGENT_CONFIGS[log.agent];
        
        if (log.type === 'code') {
          return (
            <div key={log.id} className="ml-12 group">
              <div className="relative bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden shadow-xl">
                <div className="flex items-center justify-between px-4 py-2 bg-zinc-800/50 border-b border-zinc-800">
                  <div className="flex space-x-1.5">
                    <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                    <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                    <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Generated Output</span>
                </div>
                <pre className="p-4 text-xs font-mono text-zinc-300 overflow-x-auto whitespace-pre-wrap leading-relaxed selection:bg-zinc-700">
                  {log.message}
                </pre>
              </div>
            </div>
          );
        }

        return (
          <div key={log.id} className="flex space-x-4">
            <div className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center text-white text-xs ${config.color} shadow-sm shadow-black`}>
              {config.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-xs font-bold text-zinc-300">{config.name}</span>
                <span className="text-[10px] text-zinc-600 font-mono">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </span>
                {log.type === 'success' && <i className="fas fa-check-circle text-green-500 text-[10px]"></i>}
                {log.type === 'error' && <i className="fas fa-exclamation-triangle text-red-500 text-[10px]"></i>}
              </div>
              <p className={`text-sm leading-relaxed ${
                log.type === 'error' ? 'text-red-400' : 
                log.type === 'success' ? 'text-emerald-400' : 'text-zinc-400'
              }`}>
                {log.message}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AgentLogViewer;
