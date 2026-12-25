import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

/**
 * Functional route guard that restricts access to organizer-only routes.
 *
 * Checks the role of the currently authenticated user:
 * - Organizers are allowed to access the requested route.
 * - All other users are redirected to the events list.
 *
 * Authentication is handled separately by authGuard.
 *
 * @returns `true` if the user is an organizer;
 * otherwise, returns a UrlTree redirecting to `/evenements`.
 */
export const organisateurGuard: CanActivateFn = () => {
  /**
   * Injects the Session service to access the current user.
   */
  const session = inject(Session);

  /**
   * Injects the Angular Router to create a redirect URL.
   */
  const router = inject(Router);

  /**
   * Retrieves the currently authenticated user.
   * May be undefined if no user is connected.
   */
  const utilisateur = session.utilisateur();

  // Allow navigation only if the current user has the organizer role.
  if (utilisateur?.role === 'organisateur') {
    return true;
  }

  // Redirect users without the organizer role to the events page.
  return router.createUrlTree(['/evenements']);
};
