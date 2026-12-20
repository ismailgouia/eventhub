import { Routes } from '@angular/router';

import { ListeEvenements } from './pages/liste-evenements/liste-evenements';
import { authGuard } from './guards/auth-guard';
import { organisateurGuard } from './guards/organisateur-guard';
import { PageNotFound } from './pages/page-not-found/page-not-found';

export const routes: Routes = [
  {
    path: 'evenements/:id/reserver',
    loadComponent: () => import('./pages/reservation/reservation').then((m) => m.ReservationPage),
    canActivate: [authGuard],
  },
  {
    path: 'evenements/:id/modifier',
    loadComponent: () =>
      import('./pages/modifier-evenement/modifier-evenement').then((m) => m.ModifierEvenement),
    canActivate: [authGuard, organisateurGuard],
  },
  {
    path: 'evenements/:id',
    loadComponent: () =>
      import('./pages/detail-evenement/detail-evenement').then((m) => m.DetailEvenement),
  },
  {
    path: 'evenements',
    component: ListeEvenements,
  },
  {
    path: 'connexion',
    loadComponent: () => import('./pages/connexion/connexion').then((m) => m.Connexion),
  },
  {
    path: 'mes-reservations',
    loadComponent: () =>
      import('./pages/mes-reservations/mes-reservations').then((m) => m.MesReservations),
    canActivate: [authGuard],
  },
  {
    path: 'organisateur/nouveau',
    loadComponent: () =>
      import('./pages/nouvel-evenement/nouvel-evenement').then((m) => m.NouvelEvenement),
    canActivate: [authGuard, organisateurGuard],
  },
  {
    path: '',
    redirectTo: 'evenements',
    pathMatch: 'full',
  },
  {
    path: 'organisateur/tableau-de-bord',
    loadComponent: () =>
      import('./pages/tableau-de-bord-organisateur/tableau-de-bord-organisateur').then(
        (m) => m.TableauDeBordOrganisateur,
      ),
    canActivate: [authGuard, organisateurGuard],
  },

  {
    path: '**',
    component: PageNotFound,
  },
];
