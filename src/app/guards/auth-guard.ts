import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

/**
 * Functional route guard that protects routes requiring authentication.
 *
 * Checks whether a user is currently authenticated:
 * - Authenticated users are allowed to access the requested route.
 * - Unauthenticated users are redirected to the login page.
 *
 * The originally requested URL is preserved in a query parameter
 * so the application can potentially redirect the user back
 * to that page after a successful login.
 *
 * @param route - The activated route snapshot.
 * @param state - The router state containing the requested URL.
 * @returns `true` if the user is authenticated;
 * otherwise, returns a UrlTree redirecting to `/connexion`.
 */
export const authGuard: CanActivateFn = (route, state) => {
  /**
   * Injects the Session service to check the user's authentication state.
   */
  const session = inject(Session);

  /**
   * Injects the Angular Router to handle navigation and redirection.
   */
  const router = inject(Router);

  // Allow navigation if a user is currently authenticated.
  if (session.estConnecte()) {
    return true;
  }

  // Redirect to the login page and preserve the originally requested URL.
  return router.createUrlTree(['/connexion'], {
    queryParams: { retour: state.url },
  });
};
