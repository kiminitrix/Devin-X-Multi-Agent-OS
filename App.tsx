
import React, { useState, useCallback, useMemo } from 'react';
import { AgentRole, AgentLog, ExecutionPlan, AppState } from './types';
import { AgentOrchestrator } from './services/agentOrchestrator';
import AgentActivityPanel from './components/AgentActivityPanel';
import AgentLogViewer from './components/AgentLogViewer';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    isExecuting: false,
    currentTask: null,
    logs: [],
    plan: null,
    result: null,
    activeAgents: new Set(),
  });

  const orchestrator = useMemo(() => {
    return new AgentOrchestrator({
      onLog: (log: AgentLog) => {
        setState(prev => ({ ...prev, logs: [...prev.logs, log] }));
      },
      onPlanReady: (plan: ExecutionPlan) => {
        setState(prev => ({ ...prev, plan }));
      },
      onResultReady: (result: string) => {
        setState(prev => ({ ...prev, result, isExecuting: false }));
      },
      onAgentChange: (agents: Set<AgentRole>) => {
        setState(prev => ({ ...prev, activeAgents: agents }));
      }
    });
  }, []);

  const handleSendMessage = useCallback(async (msg: string) => {
    setState(prev => ({
      ...prev,
      isExecuting: true,
      currentTask: msg,
      logs: [],
      plan: null,
      result: null,
    }));
    
    await orchestrator.executeTask(msg);
  }, [orchestrator]);

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-blue-500/30">
      {/* Sidebar - Optional Navigation */}
      <div className="w-16 border-r border-zinc-800 flex flex-col items-center py-6 space-y-8 bg-zinc-900/30 backdrop-blur-xl">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group cursor-pointer hover:scale-105 transition-transform">
          <i className="fas fa-cube text-white text-xl"></i>
        </div>
        <div className="flex flex-col space-y-4">
          <NavItem icon="fa-home" active />
          <NavItem icon="fa-history" />
          <NavItem icon="fa-cog" />
        </div>
        <div className="mt-auto">
          <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center cursor-pointer hover:bg-zinc-700 transition-colors">
            <i className="fas fa-user text-xs text-zinc-400"></i>
          </div>
        </div>
      </div>

      {/* Main Orchestration Hub */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-6 bg-zinc-950/50 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center space-x-3">
            <h1 className="text-sm font-black uppercase tracking-[0.2em] text-zinc-400">
              Devin<span className="text-blue-500">.X</span> OS
            </h1>
            <div className="h-4 w-px bg-zinc-800"></div>
            <div className="flex items-center space-x-2 text-[10px] font-mono text-zinc-500 tracking-tighter">
              <span className="flex h-1.5 w-1.5 rounded-full bg-green-500"></span>
              <span>Kernel 2.0.51-stable</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {state.plan && (
              <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 bg-zinc-900 rounded-lg border border-zinc-800">
                 <i className="fas fa-tasks text-[10px] text-zinc-500"></i>
                 <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                   Plan: {state.plan.steps.length} Steps
                 </span>
              </div>
            )}
            <button className="flex items-center space-x-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-xs font-bold transition-all border border-zinc-700">
              <i className="fas fa-plus"></i>
              <span>New Session</span>
            </button>
          </div>
        </header>

        <AgentLogViewer logs={state.logs} />
        
        <ChatInterface 
          onSendMessage={handleSendMessage} 
          isExecuting={state.isExecuting} 
        />
      </div>

      {/* Activity Monitor Sidebar */}
      <AgentActivityPanel activeAgents={state.activeAgents} />
    </div>
  );
};

const NavItem: React.FC<{ icon: string; active?: boolean }> = ({ icon, active }) => (
  <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
    active ? 'bg-zinc-800 text-blue-400 shadow-inner' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50'
  }`}>
    <i className={`fas ${icon} text-lg`}></i>
  </div>
);

export default App;
