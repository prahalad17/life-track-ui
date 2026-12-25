import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Goal } from '../models';
import { LifeTrackDataService } from '../life-track-data.service';

type GoalDraft = { name: string; description: string; targetDate: string; progress: number };

@Component({
  selector: 'app-goals',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './goals.html',
})
export class GoalsPage {
  readonly data = inject(LifeTrackDataService);
  query = '';
  showForm = false;
  formMode: 'create' | 'edit' | 'replan' = 'create';
  editingId: number | null = null;
  selected: Goal | null = null;
  draft: GoalDraft = this.emptyDraft();

  get rows(): Goal[] { const query = this.query.trim().toLowerCase(); return this.data.goals().filter(goal => !query || goal.name.toLowerCase().includes(query) || goal.description.toLowerCase().includes(query)); }
  get formTitle(): string { return this.formMode === 'create' ? 'Create a goal' : this.formMode === 'replan' ? 'Replan your goal' : 'Edit goal'; }
  private emptyDraft(): GoalDraft { return { name: '', description: '', targetDate: '', progress: 0 }; }
  openCreate(): void { this.formMode = 'create'; this.editingId = null; this.draft = { ...this.emptyDraft(), targetDate: todayString() }; this.showForm = true; this.selected = null; }
  openEdit(goal: Goal): void { this.openExisting(goal, 'edit'); }
  openReplan(goal: Goal): void { this.openExisting(goal, 'replan'); }
  private openExisting(goal: Goal, mode: 'edit' | 'replan'): void { this.formMode = mode; this.editingId = goal.id; this.draft = { name: goal.name, description: goal.description, targetDate: goal.targetDate, progress: goal.progress }; this.selected = null; this.showForm = true; }
  openDetails(goal: Goal): void { this.selected = goal; this.showForm = false; }
  closePanel(): void { this.showForm = false; this.selected = null; }
  save(): void { if (!this.draft.name.trim() || !this.draft.targetDate) return; this.data.saveGoal({ ...this.draft, name: this.draft.name.trim(), progress: Math.max(0, Math.min(100, Number(this.draft.progress) || 0)) }, this.editingId ?? undefined); this.closePanel(); }
  remove(goal: Goal): void { if (window.confirm(`Delete “${goal.name}”? Linked activities will become independent and execution history will remain.`)) { this.data.deleteGoal(goal.id); if (this.selected?.id === goal.id) this.selected = null; } }
  linkedActivityCount(goal: Goal): number { return this.data.plans().filter(plan => plan.goalId === goal.id).length; }
}

function todayString(): string { const date = new Date(); const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000); return local.toISOString().slice(0, 10); }
