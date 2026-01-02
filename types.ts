
export enum AgentRole {
  MANAGER = 'MANAGER',
  PLANNER = 'PLANNER',
  ARCHITECT = 'ARCHITECT',
  FRONTEND = 'FRONTEND',
  BACKEND = 'BACKEND',
  AI_INTEGRATION = 'AI_INTEGRATION',
  QA = 'QA',
  MEMORY = 'MEMORY'
}

export enum AgentStatus {
  IDLE = 'IDLE',
  THINKING = 'THINKING',
  WORKING = 'WORKING',
  VERIFYING = 'VERIFYING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export interface AgentLog {
  id: string;
  agent: AgentRole;
  message: string;
  timestamp: number;
  type: 'info' | 'success' | 'warning' | 'error' | 'code';
  payload?: any;
}

export interface Task {
  id: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed';
  assignedTo?: AgentRole;
}

export interface ExecutionPlan {
  objective: string;
  steps: Task[];
}

export interface AppState {
  isExecuting: boolean;
  currentTask: string | null;
  logs: AgentLog[];
  plan: ExecutionPlan | null;
  result: string | null;
  activeAgents: Set<AgentRole>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}
