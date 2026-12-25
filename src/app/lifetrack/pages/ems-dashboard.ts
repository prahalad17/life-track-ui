import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { dateOffset } from '../models';
import { LifeTrackDataService } from '../life-track-data.service';

@Component({
  selector: 'app-ems-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './ems-dashboard.html',
  styleUrl: './workspace-dashboards.scss',
})
export class EmsDashboard {
  readonly data = inject(LifeTrackDataService);
  readonly today = dateOffset(0);

  get weekPlans() { return this.data.plans().filter(plan => plan.date >= dateOffset(-6) && plan.date <= this.today && plan.status !== 'Cancelled'); }
  get completed() { return this.weekPlans.filter(plan => plan.status === 'Completed').length; }
  get completionRate() { return this.weekPlans.length ? Math.round(this.completed / this.weekPlans.length * 100) : 0; }
  get pending() { return this.data.plans().filter(plan => plan.status === 'Pending').length; }
  get missed() { return this.weekPlans.filter(plan => plan.status === 'Missed').length; }
  get upcoming() { return this.data.plans().filter(plan => plan.date > this.today && plan.status === 'Pending').sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5); }
  get recentEntries() { return [...this.data.entries()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4); }
  get weekDays() {
    return Array.from({ length: 7 }, (_, index) => {
      const date = dateOffset(index - 6);
      const plans = this.data.plans().filter(plan => plan.date === date && plan.status !== 'Cancelled');
      const completed = plans.filter(plan => plan.status === 'Completed').length;
      return {
        date,
        label: new Date(`${date}T12:00:00`).toLocaleDateString('en', { weekday: 'short' }),
        planned: plans.length,
        completed,
        height: plans.length ? Math.max(12, Math.round(completed / plans.length * 100)) : 8,
      };
    });
  }
  goalName(goalId: number | null) { return this.data.goalName(goalId); }
}
