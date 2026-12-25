import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthStateService } from '../../../auth/services/auth-state.service';

export const guestGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  const authStateService = inject(AuthStateService);

 const token = authStateService.getAccessToken();
  if (token) {
    return router.createUrlTree(['/dashboard']);
  }

  return true;
};
