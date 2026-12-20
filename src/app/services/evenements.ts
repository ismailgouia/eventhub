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
   * Key used to store events in LocalStorage.
   */
  private readonly storageKey = 'eventhub_events';

  /**
   * Loads previously saved events from LocalStorage.
   */
  private chargerEvenements(): Evenement[] {
    const donnees = localStorage.getItem(this.storageKey);

    if (!donnees) {
      return EVENEMENTS;
    }

    try {
      const evenements = JSON.parse(donnees) as Evenement[];

      return evenements.map((evenement) => ({
        ...evenement,
        date: new Date(evenement.date),
      }));
    } catch {
      console.error('Impossible de charger les événements sauvegardés.');
      return EVENEMENTS;
    }
  }

  /**
   * Stocke les événements dans un Signal.
   *
   * Initialise la liste à partir des données locales.
   *
   * @private
   */
  private evenements = signal<Evenement[]>(this.chargerEvenements());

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

  /**
   * Adds a new event to the shared event list.
   *
   * Generates a unique ID and initializes its reservation count.
   *
   * @param evenement Data of the event to create.
   * @returns The ID assigned to the new event.
   */
  ajouterEvenement(evenement: Omit<Evenement, 'id' | 'placesReservees'>): number {
    const id = Math.max(0, ...this.evenements().map((e) => e.id)) + 1;

    const nouvelEvenement: Evenement = {
      ...evenement,
      id,
      placesReservees: 0,
    };

    this.evenements.update((liste) => [...liste, nouvelEvenement]);

    localStorage.setItem(this.storageKey, JSON.stringify(this.evenements()));

    return id;
  }

  /**
   * Updates an existing event.
   *
   * @param evenement Événement contenant les nouvelles informations.
   */
  modifierEvenement(evenement: Evenement): void {
    this.evenements.update((liste) => liste.map((e) => (e.id === evenement.id ? evenement : e)));

    localStorage.setItem(this.storageKey, JSON.stringify(this.evenements()));
  }

  /**
   * Deletes an event using its ID.
   *
   * @param id Identifiant de l'événement à supprimer.
   */
  supprimerEvenement(id: number): void {
    this.evenements.update((liste) => liste.filter((evenement) => evenement.id !== id));

    localStorage.setItem(this.storageKey, JSON.stringify(this.evenements()));
  }
}
