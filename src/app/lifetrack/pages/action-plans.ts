import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActionPlan, Goal } from '../models';
import { LifeTrackDataService } from '../life-track-data.service';

type PlanDraft = { name: string; date: string; status: ActionPlan['status']; goalId: string; notes: string };

@Component({
  selector: 'app-action-plans',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './action-plans.html',
})
export class ActionPlansPage {
  readonly data = inject(LifeTrackDataService);
  query = '';
  statusFilter = 'All statuses';
  showForm = false;
  formMode: 'create' | 'edit' | 'replan' = 'create';
  editingId: number | null = null;
  selected: ActionPlan | null = null;
  draft: PlanDraft = this.emptyDraft();

  get goals(): Goal[] { return this.data.goals(); }
  get rows(): ActionPlan[] {
    const query = this.query.trim().toLowerCase();
    return [...this.data.plans()]
      .filter(plan => this.statusFilter === 'All statuses' || plan.status === this.statusFilter)
      .filter(plan => !query || plan.name.toLowerCase().includes(query) || (this.data.goalName(plan.goalId) ?? '').toLowerCase().includes(query))
      .sort((a, b) => b.date.localeCompare(a.date));
  }
  get formTitle(): string { return this.formMode === 'create' ? 'Plan an activity' : this.formMode === 'replan' ? 'Replan activity' : 'Edit action plan'; }

  private emptyDraft(): PlanDraft { return { name: '', date: '', status: 'Pending', goalId: '', notes: '' }; }
  openCreate(): void { this.formMode = 'create'; this.editingId = null; this.draft = { ...this.emptyDraft(), date: this.today() }; this.showForm = true; this.selected = null; }
  openEdit(plan: ActionPlan): void { this.openExisting(plan, 'edit'); }
  openReplan(plan: ActionPlan): void { this.openExisting(plan, 'replan'); }
  private openExisting(plan: ActionPlan, mode: 'edit' | 'replan'): void {
    this.formMode = mode; this.editingId = plan.id; this.selected = null;
    this.draft = { name: plan.name, date: plan.date, status: plan.status, goalId: plan.goalId === null ? '' : String(plan.goalId), notes: plan.notes };
    this.showForm = true;
  }
  openDetails(plan: ActionPlan): void { this.selected = plan; this.showForm = false; }
  closePanel(): void { this.showForm = false; this.selected = null; }
  save(): void {
    if (!this.draft.name.trim() || !this.draft.date) return;
    this.data.savePlan({ ...this.draft, name: this.draft.name.trim(), goalId: this.draft.goalId ? Number(this.draft.goalId) : null }, this.editingId ?? undefined);
    this.closePanel();
  }
  remove(plan: ActionPlan): void {
    if (window.confirm(`Delete “${plan.name}”? Existing execution entries will remain in history.`)) {
      this.data.deletePlan(plan.id);
      if (this.selected?.id === plan.id) this.selected = null;
    }
  }
  goalName(plan: ActionPlan): string | null { return this.data.goalName(plan.goalId); }
  private today(): string { const date = new Date(); const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000); return local.toISOString().slice(0, 10); }
}
