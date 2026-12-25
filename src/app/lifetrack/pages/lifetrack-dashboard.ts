import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthStateService } from '../../auth/services/auth-state.service';
import { ActionPlan, dateOffset } from '../models';
import { LifeTrackDataService } from '../life-track-data.service';

@Component({
  selector: 'app-lifetrack-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './lifetrack-dashboard.html',
  styleUrl: './lifetrack-dashboard.scss',
})
export class LifeTrackDashboard {
  readonly data = inject(LifeTrackDataService);
  readonly authState = inject(AuthStateService);
  readonly today = dateOffset(0);

  get firstName(): string {
    return this.authState.getUserName()?.trim().split(/\s+/)[0] || 'Alex';
  }

  get todayPlans(): ActionPlan[] {
    return this.data.plans().filter(plan => plan.date === this.today);
  }

  get pendingToday(): ActionPlan[] {
    return this.todayPlans.filter(plan => plan.status === 'Pending');
  }

  get completedToday(): ActionPlan[] {
    return this.todayPlans.filter(plan => plan.status === 'Completed');
  }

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
        height: plans.length ? Math.max(12, Math.round((completed / plans.length) * 100)) : 8,
      };
    });
  }

  get weeklyCompletion(): number {
    const plans = this.data.plans().filter(plan => plan.date >= dateOffset(-6) && plan.date <= this.today && plan.status !== 'Cancelled');
    return plans.length ? Math.round((plans.filter(plan => plan.status === 'Completed').length / plans.length) * 100) : 0;
  }

  get upcoming(): ActionPlan[] {
    return this.data.plans()
      .filter(plan => plan.date > this.today && plan.status === 'Pending')
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 4);
  }

  get motivation(): string {
    if (this.completedToday.length > 0) {
      return `You have already made room for progress today. ${this.completedToday.length} ${this.completedToday.length === 1 ? 'activity is' : 'activities are'} complete.`;
    }
    return 'A steady next step is enough. Start with the activity that feels easiest to begin.';
  }

  get systemHighlight(): { title: string; detail: string; route: string; link: string } {
    const missedThisWeek = this.data.plans().filter(plan => plan.status === 'Missed' && plan.date >= dateOffset(-6) && plan.date <= this.today).length;
    if (missedThisWeek > 0) {
      return {
        title: `${missedThisWeek} activity ${missedThisWeek === 1 ? 'was' : 'were'} missed this week`,
        detail: 'Use that information to make the next plan more workable.',
        route: '/execution/plans',
        link: 'Review plans',
      };
    }
    const upcomingCount = this.upcoming.length;
    return {
      title: upcomingCount ? `${upcomingCount} activities are coming up soon` : 'Your next step can stay small',
      detail: upcomingCount ? 'A quick look ahead can help keep the week comfortable.' : 'Make a simple plan whenever you are ready.',
      route: upcomingCount ? '/execution/plans' : '/goals/list',
      link: upcomingCount ? 'View schedule' : 'Browse goals',
    };
  }

  goalName(plan: ActionPlan): string | null {
    return this.data.goalName(plan.goalId);
  }

  complete(plan: ActionPlan): void {
    this.data.markPlanComplete(plan.id);
  }
}
