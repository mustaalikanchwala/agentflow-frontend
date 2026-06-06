export interface User {
  id: string;
  email: string;
  role: 'user' | 'admin';
  created_at: string;
}

export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'failed';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ToolCall {
  id: string;
  name: string;
  input: string; // JSON string or text
  output: string;
  timestamp: string;
}

export type AgentRunStatus = 'pending' | 'in_progress' | 'completed' | 'failed';

export interface AgentRun {
  id: string;
  prompt: string;
  status: AgentRunStatus;
  tool_calls: ToolCall[];
  result?: string;
  userId: string;
  createdAt: string;
}
