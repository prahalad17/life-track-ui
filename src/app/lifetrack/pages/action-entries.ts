import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActionEntry } from '../models';
import { LifeTrackDataService } from '../life-track-data.service';

type EntryDraft = { name: string; date: string; goalId: string; notes: string };

@Component({
  selector: 'app-action-entries',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './action-entries.html',
})
export class ActionEntriesPage {
  readonly data = inject(LifeTrackDataService);
  query = '';
  showForm = false;
  editingId: number | null = null;
  selected: ActionEntry | null = null;
  draft: EntryDraft = this.emptyDraft();

  get rows(): ActionEntry[] {
    const query = this.query.trim().toLowerCase();
    return [...this.data.entries()].filter(entry => !query || entry.name.toLowerCase().includes(query) || (this.data.goalName(entry.goalId) ?? '').toLowerCase().includes(query)).sort((a, b) => b.date.localeCompare(a.date));
  }
  private emptyDraft(): EntryDraft { return { name: '', date: this.today(), goalId: '', notes: '' }; }
  openCreate(): void { this.editingId = null; this.draft = this.emptyDraft(); this.selected = null; this.showForm = true; }
  openEdit(entry: ActionEntry): void { this.editingId = entry.id; this.draft = { name: entry.name, date: entry.date, goalId: entry.goalId === null ? '' : String(entry.goalId), notes: entry.notes }; this.selected = null; this.showForm = true; }
  openDetails(entry: ActionEntry): void { this.selected = entry; this.showForm = false; }
  closePanel(): void { this.showForm = false; this.selected = null; }
  save(): void {
    if (!this.draft.name.trim() || !this.draft.date) return;
    const linkedPlan = this.editingId ? this.data.entries().find(entry => entry.id === this.editingId)?.planId ?? null : null;
    this.data.saveEntry({ ...this.draft, name: this.draft.name.trim(), goalId: this.draft.goalId ? Number(this.draft.goalId) : null, planId: linkedPlan }, this.editingId ?? undefined);
    this.closePanel();
  }
  remove(entry: ActionEntry): void { if (window.confirm(`Delete the execution entry “${entry.name}”?`)) { this.data.deleteEntry(entry.id); if (this.selected?.id === entry.id) this.selected = null; } }
  goalName(entry: ActionEntry): string | null { return this.data.goalName(entry.goalId); }
  private today(): string { const date = new Date(); const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000); return local.toISOString().slice(0, 10); }
}
