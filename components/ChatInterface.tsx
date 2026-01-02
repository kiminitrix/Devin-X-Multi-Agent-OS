
import React, { useState } from 'react';

interface ChatInterfaceProps {
  onSendMessage: (msg: string) => void;
  isExecuting: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onSendMessage, isExecuting }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isExecuting) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="p-4 border-t border-zinc-800 bg-zinc-900/50 backdrop-blur-xl">
      <form onSubmit={handleSubmit} className="relative max-w-4xl mx-auto group">
        <textarea
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          disabled={isExecuting}
          placeholder={isExecuting ? "Agents working..." : "What complex problem should the agents solve today?"}
          className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 pr-24 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all resize-none overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-zinc-600"
        />
        <div className="absolute right-2 top-2 bottom-2 flex items-center space-x-2">
          {isExecuting ? (
             <div className="flex items-center space-x-2 bg-zinc-700/50 px-3 py-1.5 rounded-lg border border-zinc-600 text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-ping"></div>
                <span>Executing Task</span>
             </div>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              className="h-full px-4 bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-700 text-white rounded-lg transition-colors flex items-center space-x-2 shadow-lg shadow-blue-900/20 group-hover:shadow-blue-900/40"
            >
              <span className="text-xs font-bold uppercase tracking-widest">Run</span>
              <i className="fas fa-paper-plane text-[10px]"></i>
            </button>
          )}
        </div>
      </form>
      <div className="mt-3 text-[10px] text-center text-zinc-600 uppercase tracking-widest font-bold">
        Powered by Gemini 3 Pro & Flash • Multi-Agent Orchestration
      </div>
    </div>
  );
};

export default ChatInterface;
