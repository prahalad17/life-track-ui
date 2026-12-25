import { Injectable, signal } from '@angular/core';
import { ActionEntry, ActionPlan, dateOffset, Goal } from './models';

/**
 * UI prototype data only. Replace this store with the approved EMS/GMS API
 * contracts once those service specifications are available.
 */
@Injectable({ providedIn: 'root' })
export class LifeTrackDataService {
  readonly goals = signal<Goal[]>([
    {
      id: 1,
      name: 'Build strength sustainably',
      description: 'Progress through a steady strength routine and improve push-up capacity.',
      targetDate: dateOffset(45),
      progress: 68,
    },
    {
      id: 2,
      name: 'Complete the DSA roadmap',
      description: 'Work through the core data structures and algorithms learning plan.',
      targetDate: dateOffset(75),
      progress: 42,
    },
    {
      id: 3,
      name: 'Read 12 books this year',
      description: 'Keep reading consistently, one session at a time.',
      targetDate: dateOffset(160),
      progress: 58,
    },
  ]);

  readonly plans = signal<ActionPlan[]>([
    { id: 1, name: 'Strength session · push-up progression', date: dateOffset(0), status: 'Pending', goalId: 1, notes: 'Keep the pace comfortable.' },
    { id: 2, name: 'DSA pattern practice', date: dateOffset(0), status: 'Completed', goalId: 2, notes: 'Sliding window and two pointers.' },
    { id: 3, name: 'Read 20 pages', date: dateOffset(0), status: 'Completed', goalId: 3, notes: '' },
    { id: 4, name: 'Morning walk', date: dateOffset(0), status: 'Pending', goalId: null, notes: 'A standalone daily activity.' },
    { id: 5, name: 'Mobility and recovery', date: dateOffset(-1), status: 'Completed', goalId: 1, notes: '' },
    { id: 6, name: 'System design review', date: dateOffset(-2), status: 'Completed', goalId: 2, notes: '' },
    { id: 7, name: 'Push-up progression', date: dateOffset(-3), status: 'Missed', goalId: 1, notes: 'Moved to the next available day.' },
    { id: 8, name: 'Evening reading', date: dateOffset(-4), status: 'Completed', goalId: 3, notes: '' },
    { id: 9, name: 'DSA practice block', date: dateOffset(-5), status: 'Completed', goalId: 2, notes: '' },
    { id: 10, name: 'Strength session', date: dateOffset(-6), status: 'Completed', goalId: 1, notes: '' },
    { id: 11, name: 'Light recovery session', date: dateOffset(1), status: 'Pending', goalId: 1, notes: '' },
    { id: 12, name: 'DSA mock interview', date: dateOffset(2), status: 'Pending', goalId: 2, notes: '' },
    { id: 13, name: 'Reading session', date: dateOffset(3), status: 'Pending', goalId: 3, notes: '' },
  ]);

  readonly entries = signal<ActionEntry[]>([
    { id: 1, name: 'Mobility and recovery', date: dateOffset(-1), goalId: 1, planId: 5, notes: 'Completed the full mobility routine.' },
    { id: 2, name: 'System design review', date: dateOffset(-2), goalId: 2, planId: 6, notes: 'Reviewed caching and trade-offs.' },
    { id: 3, name: 'Evening reading', date: dateOffset(-4), goalId: 3, planId: 8, notes: '' },
    { id: 4, name: 'DSA practice block', date: dateOffset(-5), goalId: 2, planId: 9, notes: '' },
    { id: 5, name: 'Strength session', date: dateOffset(-6), goalId: 1, planId: 10, notes: '' },
    { id: 6, name: 'DSA pattern practice', date: dateOffset(0), goalId: 2, planId: 2, notes: 'Sliding window and two pointers.' },
    { id: 7, name: 'Read 20 pages', date: dateOffset(0), goalId: 3, planId: 3, notes: '' },
  ]);

  private nextGoalId = 4;
  private nextPlanId = 14;
  private nextEntryId = 8;

  goalName(goalId: number | null): string | null {
    if (goalId === null) return null;
    return this.goals().find(goal => goal.id === goalId)?.name ?? null;
  }

  saveGoal(value: Omit<Goal, 'id'>, id?: number): void {
    this.goals.update(goals => id
      ? goals.map(goal => goal.id === id ? { ...value, id } : goal)
      : [...goals, { ...value, id: this.nextGoalId++ }]);
  }

  deleteGoal(id: number): void {
    this.goals.update(goals => goals.filter(goal => goal.id !== id));
    this.plans.update(plans => plans.map(plan => plan.goalId === id ? { ...plan, goalId: null } : plan));
    this.entries.update(entries => entries.map(entry => entry.goalId === id ? { ...entry, goalId: null } : entry));
  }

  savePlan(value: Omit<ActionPlan, 'id'>, id?: number): void {
    this.plans.update(plans => id
      ? plans.map(plan => plan.id === id ? { ...value, id } : plan)
      : [...plans, { ...value, id: this.nextPlanId++ }]);
  }

  deletePlan(id: number): void {
    this.plans.update(plans => plans.filter(plan => plan.id !== id));
  }

  markPlanComplete(id: number): void {
    const plan = this.plans().find(item => item.id === id);
    if (!plan || plan.status === 'Completed') return;
    this.plans.update(plans => plans.map(item => item.id === id ? { ...item, status: 'Completed' } : item));
    this.entries.update(entries => [
      { id: this.nextEntryId++, name: plan.name, date: dateOffset(0), goalId: plan.goalId, planId: plan.id, notes: plan.notes },
      ...entries,
    ]);
  }

  saveEntry(value: Omit<ActionEntry, 'id'>, id?: number): void {
    this.entries.update(entries => id
      ? entries.map(entry => entry.id === id ? { ...value, id } : entry)
      : [{ ...value, id: this.nextEntryId++ }, ...entries]);
  }

  deleteEntry(id: number): void {
    this.entries.update(entries => entries.filter(entry => entry.id !== id));
  }
}
