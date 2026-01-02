
import { AgentRole, AgentLog, ExecutionPlan, Task } from "../types";
import { geminiService } from "./geminiService";

export class AgentOrchestrator {
  private logs: AgentLog[] = [];
  private onLog: (log: AgentLog) => void;
  private onPlanReady: (plan: ExecutionPlan) => void;
  private onResultReady: (result: string) => void;
  private onAgentChange: (agents: Set<AgentRole>) => void;
  
  private activeAgents: Set<AgentRole> = new Set();

  constructor(callbacks: {
    onLog: (log: AgentLog) => void;
    onPlanReady: (plan: ExecutionPlan) => void;
    onResultReady: (result: string) => void;
    onAgentChange: (agents: Set<AgentRole>) => void;
  }) {
    this.onLog = callbacks.onLog;
    this.onPlanReady = callbacks.onPlanReady;
    this.onResultReady = callbacks.onResultReady;
    this.onAgentChange = callbacks.onAgentChange;
  }

  private addLog(agent: AgentRole, message: string, type: AgentLog['type'] = 'info', payload?: any) {
    const log: AgentLog = {
      id: Math.random().toString(36).substring(7),
      agent,
      message,
      timestamp: Date.now(),
      type,
      payload
    };
    this.logs.push(log);
    this.onLog(log);
  }

  private setAgentActive(role: AgentRole, active: boolean) {
    if (active) this.activeAgents.add(role);
    else this.activeAgents.delete(role);
    this.onAgentChange(new Set(this.activeAgents));
  }

  async executeTask(objective: string) {
    this.logs = [];
    this.activeAgents.clear();
    
    // 1. Manager receives task
    this.setAgentActive(AgentRole.MANAGER, true);
    this.addLog(AgentRole.MANAGER, `Received objective: "${objective}"`, 'info');
    
    try {
      // 2. Planner creates the roadmap
      this.setAgentActive(AgentRole.PLANNER, true);
      this.addLog(AgentRole.PLANNER, "Creating execution roadmap...", 'info');
      
      const plan: ExecutionPlan = await geminiService.generatePlan(objective);
      this.onPlanReady(plan);
      this.addLog(AgentRole.PLANNER, "Roadmap finalized.", 'success', plan);
      this.setAgentActive(AgentRole.PLANNER, false);

      let cumulativeContext = objective;
      let finalResult = "";

      // 3. Sequential Execution of Steps
      for (const step of plan.steps) {
        const role = step.assignedTo || AgentRole.MANAGER;
        this.setAgentActive(role, true);
        this.addLog(role, `Executing: ${step.description}`, 'info');

        const output = await geminiService.runAgentTask(role, step.description, cumulativeContext);
        
        this.addLog(role, `Completed: ${step.description}`, 'success');
        this.addLog(role, output, 'code');
        
        cumulativeContext += `\n\nResult from ${role}: ${output}`;
        finalResult = output; // Over-simplified for now, usually would be a merge
        
        this.setAgentActive(role, false);
      }

      // 4. QA Final Review
      this.setAgentActive(AgentRole.QA, true);
      this.addLog(AgentRole.QA, "Reviewing final output...", 'info');
      const review = await geminiService.runAgentTask(AgentRole.QA, `Review the following results and ensure they meet the objective: ${objective}`, cumulativeContext);
      this.addLog(AgentRole.QA, review, 'success');
      this.setAgentActive(AgentRole.QA, false);

      this.onResultReady(cumulativeContext);
      this.addLog(AgentRole.MANAGER, "All tasks completed successfully.", 'success');

    } catch (error) {
      this.addLog(AgentRole.MANAGER, `Workflow failed: ${error}`, 'error');
    } finally {
      this.setAgentActive(AgentRole.MANAGER, false);
    }
  }
}
