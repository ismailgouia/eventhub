import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

/**
 * Guard responsible for protecting routes
 * that require an authenticated user.
 *
 * Redirects unauthenticated users to the login page
 * while preserving the originally requested URL.
 */
export const authGuard: CanActivateFn = (route, state) => {
  const session = inject(Session);
  const router = inject(Router);

  if (session.estConnecte()) {
    return true;
  }

  return router.createUrlTree(['/connexion'], {
    queryParams: { retour: state.url },
  });
};
