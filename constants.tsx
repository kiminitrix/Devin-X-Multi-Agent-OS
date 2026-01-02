
import React from 'react';
import { AgentRole } from './types';

export const AGENT_CONFIGS: Record<AgentRole, { name: string; icon: React.ReactNode; color: string; description: string }> = {
  [AgentRole.MANAGER]: {
    name: 'Manager Agent',
    icon: <i className="fas fa-user-tie"></i>,
    color: 'bg-blue-500',
    description: 'Orchestrates the workflow and handles user communication.'
  },
  [AgentRole.PLANNER]: {
    name: 'Planner Agent',
    icon: <i className="fas fa-route"></i>,
    color: 'bg-purple-500',
    description: 'Decomposes complex goals into actionable steps.'
  },
  [AgentRole.ARCHITECT]: {
    name: 'Architect Agent',
    icon: <i className="fas fa-drafting-compass"></i>,
    color: 'bg-indigo-500',
    description: 'Designs system architecture and data models.'
  },
  [AgentRole.FRONTEND]: {
    name: 'Frontend Agent',
    icon: <i className="fas fa-code"></i>,
    color: 'bg-cyan-500',
    description: 'Builds UI components and handles aesthetics.'
  },
  [AgentRole.BACKEND]: {
    name: 'Backend Agent',
    icon: <i className="fas fa-server"></i>,
    color: 'bg-emerald-500',
    description: 'Develops API logic and database schemas.'
  },
  [AgentRole.AI_INTEGRATION]: {
    name: 'AI Integration Agent',
    icon: <i className="fas fa-brain"></i>,
    color: 'bg-orange-500',
    description: 'Configures LLM parameters and model routing.'
  },
  [AgentRole.QA]: {
    name: 'QA Agent',
    icon: <i className="fas fa-shield-check"></i>,
    color: 'bg-red-500',
    description: 'Tests logic, edge cases, and verifies output.'
  },
  [AgentRole.MEMORY]: {
    name: 'Memory Agent',
    icon: <i className="fas fa-microchip"></i>,
    color: 'bg-amber-500',
    description: 'Maintains context across sessions and tasks.'
  }
};

export const SYSTEM_INSTRUCTIONS: Record<AgentRole, string> = {
  [AgentRole.MANAGER]: "You are the project manager. Coordinate between agents to solve the user's task. Always start by delegating to the Planner.",
  [AgentRole.PLANNER]: "You are a strategic planner. Breakdown the user's objective into a list of specific, sequential tasks for Architect, Frontend, Backend, and QA agents.",
  [AgentRole.ARCHITECT]: "Design the system structure. Define data models, state management strategies, and file structures.",
  [AgentRole.FRONTEND]: "You are a senior React developer. Write modern, clean TSX code using Tailwind CSS for the user's requirements.",
  [AgentRole.BACKEND]: "Develop robust API endpoints and server-side logic using Node.js/Next.js conventions.",
  [AgentRole.AI_INTEGRATION]: "Optimise the use of Gemini and other models. Select the best model (Pro vs Flash) for each task phase.",
  [AgentRole.QA]: "Critically review the output of other agents. Identify bugs, security flaws, or UI inconsistencies.",
  [AgentRole.MEMORY]: "Recall relevant information from past interactions to provide context for the current task."
};
