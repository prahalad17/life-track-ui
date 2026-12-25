export type PlanStatus = 'Pending' | 'Completed' | 'Missed' | 'Cancelled';

export interface Goal {
  id: number;
  name: string;
  description: string;
  targetDate: string;
  progress: number;
}

export interface ActionPlan {
  id: number;
  name: string;
  date: string;
  status: PlanStatus;
  goalId: number | null;
  notes: string;
}

export interface ActionEntry {
  id: number;
  name: string;
  date: string;
  goalId: number | null;
  planId: number | null;
  notes: string;
}

export function dateOffset(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
}
