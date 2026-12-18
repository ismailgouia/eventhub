import { Injectable, signal, computed } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

/**
 * Service responsable de la gestion de la session utilisateur.
 *
 * Centralise les informations de l'utilisateur connecté
 * et permet de vérifier son état de connexion et son rôle.
 *
 * @example
 * session.connecter(utilisateur);
 */
@Injectable({
  providedIn: 'root'
})
export class Session {

  /**
   * Stocke les informations de l'utilisateur connecté.
   * La valeur initiale est null.
   *
   * @private
   */
  private utilisateurConnecte =
    signal<Utilisateur | null>(null);

  /**
   * Expose les informations de l'utilisateur
   * en lecture seule.
   */
  readonly utilisateur =
    this.utilisateurConnecte.asReadonly();

  /**
   * Indique si un utilisateur est actuellement connecté.
   *
   * @returns true si un utilisateur est connecté,
   * false sinon.
   */
  readonly estConnecte =
    computed(() => this.utilisateur() !== null);

  /**
   * Vérifie si l'utilisateur connecté possède
   * le rôle organisateur.
   *
   * @returns true si l'utilisateur est organisateur,
   * false sinon.
   */
  readonly estOrganisateur =
    computed(() => this.utilisateur()?.role === 'organisateur');

  /**
   * Enregistre un utilisateur comme utilisateur connecté.
   *
   * @param utilisateur Informations de l'utilisateur
   * à enregistrer dans la session.
   */
  connecter(utilisateur: Utilisateur): void {
    this.utilisateurConnecte.set(utilisateur);
  }

  /**
   * Déconnecte l'utilisateur actuellement connecté
   * en réinitialisant la session.
   */
  deconnecter(): void {
    this.utilisateurConnecte.set(null);
  }
}
