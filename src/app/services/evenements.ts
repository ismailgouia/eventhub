import { Injectable, signal } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { EVENEMENTS } from '../donnees/evenements';

/**
 * Service responsable de la gestion des événements.
 *
 * Centralise la liste des événements et fournit
 * un accès réactif aux composants de l'application.
 */
@Injectable({
  providedIn: 'root',
})
export class Evenements {
  /**
   * Stocke les événements dans un Signal.
   *
   * Initialise la liste à partir des données locales.
   *
   * @private
   */
  private evenements = signal<Evenement[]>(EVENEMENTS);

  /**
   * Expose la liste des événements en lecture seule.
   */
  readonly listeEvenements = this.evenements.asReadonly();

  /**
   * Recherche un événement à partir de son identifiant.
   *
   * @param id Identifiant de l'événement recherché.
   * @returns L'événement correspondant ou undefined s'il n'existe pas.
   */
  getEvenementParId(id: number): Evenement | undefined {
    return this.listeEvenements().find((evenement) => evenement.id === id);
  }
}
