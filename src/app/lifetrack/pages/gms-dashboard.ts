import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { dateOffset } from '../models';
import { LifeTrackDataService } from '../life-track-data.service';

@Component({
  selector: 'app-gms-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './gms-dashboard.html',
  styleUrl: './workspace-dashboards.scss',
})
export class GmsDashboard {
  readonly data = inject(LifeTrackDataService);

  get goals() { return this.data.goals(); }
  get averageProgress() { return this.goals.length ? Math.round(this.goals.reduce((sum, goal) => sum + goal.progress, 0) / this.goals.length) : 0; }
  get completedGoals() { return this.goals.filter(goal => goal.progress >= 100).length; }
  get activeGoals() { return this.goals.filter(goal => goal.progress < 100).length; }
  get approachingGoals() { return this.goals.filter(goal => goal.progress < 100 && goal.targetDate >= dateOffset(0) && goal.targetDate <= dateOffset(30)); }
}
