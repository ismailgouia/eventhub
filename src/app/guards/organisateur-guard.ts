import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

/**
 * Guard responsible for protecting organizer-only routes.
 *
 * Redirects students to the events list when they try
 * to access an organizer page.
 *
 * Authentication is handled separately by authGuard.
 */
export const organisateurGuard: CanActivateFn = () => {
  const session = inject(Session);
  const router = inject(Router);

  const utilisateur = session.utilisateur();

  if (utilisateur?.role === 'organisateur') {
    return true;
  }

  return router.createUrlTree(['/evenements']);
};
