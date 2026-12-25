import { Routes } from '@angular/router';
import { LoginComponent } from './auth/pages/login/login';
import { authGuard } from './core/guards/auth/auth-guard';
import { PublicLayout } from './core/layouts/public-layout/public-layout';
import { Landing } from './core/pages/landing/landing';

import { Register } from './auth/pages/register/register';
import { CheckEmail } from './auth/pages/check-email/check-email';
import { MainLayout } from './layout/main-layout/main-layout';
import { guestGuard } from './core/guards/guest/guest-guard';
import { AuthShell } from './auth/pages/auth-shell/auth-shell';
import { LifeTrackDashboard } from './lifetrack/pages/lifetrack-dashboard';
import { EmsDashboard } from './lifetrack/pages/ems-dashboard';
import { GmsDashboard } from './lifetrack/pages/gms-dashboard';
import { ActionPlansPage } from './lifetrack/pages/action-plans';
import { ActionEntriesPage } from './lifetrack/pages/action-entries';
import { GoalsPage } from './lifetrack/pages/goals';
export const routes: Routes = [


 
  /* ----------------------------
   * 🔓 Public area
   * ---------------------------- */
  { path: '', 
    component: PublicLayout,
    canActivate: [guestGuard],
    children: [
      {
        path: '',
        component: Landing
      },
      {
        path: 'auth',
        component: AuthShell,
        children: [
          { path: 'login', component: LoginComponent },
          { path: 'register', component: Register },
          { path: 'check-email', component: CheckEmail }
        ]
      }
    ]
   },


   /* ----------------------------
   * 🔒 Protected area
   * ---------------------------- */

  {
    path: '',
    canActivate: [authGuard],
    component: MainLayout,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: LifeTrackDashboard },
      {
        path: 'execution',
        children: [
          { path: '', component: EmsDashboard },
          { path: 'plans', component: ActionPlansPage },
          { path: 'entries', component: ActionEntriesPage },
        ],
      },
      {
        path: 'goals',
        children: [
          { path: '', component: GmsDashboard },
          { path: 'list', component: GoalsPage },
        ],
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },

];
