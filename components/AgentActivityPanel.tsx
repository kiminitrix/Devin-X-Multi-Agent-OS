
import React from 'react';
import { AgentRole } from '../types';
import { AGENT_CONFIGS } from '../constants';

interface AgentActivityPanelProps {
  activeAgents: Set<AgentRole>;
}

const AgentActivityPanel: React.FC<AgentActivityPanelProps> = ({ activeAgents }) => {
  return (
    <div className="bg-zinc-900 border-l border-zinc-800 w-80 flex flex-col h-full">
      <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Agent Activity</h2>
        <span className="text-xs bg-zinc-800 px-2 py-1 rounded-full text-zinc-300">
          {activeAgents.size} Active
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {(Object.keys(AGENT_CONFIGS) as AgentRole[]).map((role) => {
          const config = AGENT_CONFIGS[role];
          const isActive = activeAgents.has(role);

          return (
            <div 
              key={role} 
              className={`flex items-center space-x-3 p-3 rounded-lg border transition-all duration-300 ${
                isActive ? 'bg-zinc-800 border-zinc-700 shadow-lg shadow-black/20' : 'bg-zinc-900/50 border-transparent opacity-50'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${config.color} ${isActive ? 'animate-pulse' : ''}`}>
                {config.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium truncate">{config.name}</h3>
                  {isActive && <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>}
                </div>
                <p className="text-xs text-zinc-500 truncate">{isActive ? 'Working...' : 'Idle'}</p>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-zinc-800 text-[10px] text-zinc-500 text-center uppercase tracking-widest">
        System Core: Running
      </div>
    </div>
  );
};

export default AgentActivityPanel;
