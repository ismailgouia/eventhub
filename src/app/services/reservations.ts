import { Injectable, signal, computed, inject } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Session } from './session';
import { Evenements } from './evenements';

/**
 * Définit les différents résultats possibles
 * lors de la tentative de création d'une réservation.
 *
 * - 'success' : réservation créée avec succès.
 * - 'event-not-found' : événement inexistant.
 * - 'invalid-quantity' : nombre de places invalide.
 * - 'already-reserved' : l'étudiant possède déjà une réservation.
 * - 'event-passed' : la date de l'événement est dépassée.
 * - 'insufficient-places' : nombre de places insuffisant.
 */
export type ResultatReservation =
  | 'success'
  | 'event-not-found'
  | 'invalid-quantity'
  | 'already-reserved'
  | 'event-passed'
  | 'insufficient-places';

/**
 * Service responsable de la gestion des réservations
 * au sein de l'application EventHub.
 *
 * Il permet d'ajouter et de rechercher des réservations,
 * de vérifier leur validité et de calculer le nombre
 * de places disponibles pour chaque événement.
 *
 * Il utilise les services Session et Evenements
 * pour accéder aux informations de l'utilisateur connecté
 * et aux données des événements.
 *
 * @example
 * const service = inject(Reservations);
 * service.nombreReservations();
 */
@Injectable({
  providedIn: 'root',
})
export class Reservations {
  /**
   * Key used to store reservations in LocalStorage.
   */
  private readonly storageKey = 'eventhub_reservations';
  /**
   * Instance du service Session permettant
   * d'accéder aux informations de l'utilisateur connecté.
   *
   * @private
   */
  private session = inject(Session);

  /**
   * Instance du service Evenements permettant
   * de rechercher un événement et de consulter
   * sa capacité ainsi que ses places déjà réservées.
   *
   * @private
   */
  private evenements = inject(Evenements);

  /**
   * Calcule automatiquement le nombre de réservations
   * associées à l'utilisateur actuellement connecté.
   *
   * Dépend du Signal utilisateur du service Session
   * et du Signal contenant la liste des réservations.
   *
   * Retourne 0 lorsqu'aucun utilisateur n'est connecté.
   *
   * @returns Le nombre de réservations de l'utilisateur.
   */
  readonly nombreReservations = computed(() => {
    const email = this.session.utilisateur()?.email;

    if (!email) {
      return 0;
    }

    return this.getReservationsParEmail(email).length;
  });

  /**
   * Stocke la liste des réservations sous forme
   * de Signal réactif.
   *
   * La liste est initialement vide.
   *
   * @private
   */
  /**
   * Loads previously saved reservations from LocalStorage.
   */
  private chargerReservations(): Reservation[] {
    const donnees = localStorage.getItem(this.storageKey);

    if (!donnees) {
      return [];
    }

    try {
      const reservations = JSON.parse(donnees) as Reservation[];

      return reservations.map((reservation) => ({
        ...reservation,
        dateReservation: new Date(reservation.dateReservation),
      }));
    } catch {
      console.error('Impossible de charger les réservations sauvegardées.');
      return [];
    }
  }

  private reservations = signal<Reservation[]>(this.chargerReservations());

  /**
   * Expose la liste des réservations en lecture seule.
   *
   * Empêche les composants utilisant ce service
   * de modifier directement la liste des réservations.
   */
  readonly listeReservations = this.reservations.asReadonly();

  /**
   * Ajoute une nouvelle réservation à la liste existante.
   *
   * Utilise update() et le Spread Operator
   * pour créer un nouveau tableau sans modifier
   * directement le tableau précédent.
   *
   * @param reservation Réservation à ajouter.
   * @returns void
   */
  ajouterReservation(reservation: Reservation): void {
    this.reservations.update((liste) => [...liste, reservation]);

    localStorage.setItem(this.storageKey, JSON.stringify(this.reservations()));
  }

  /**
   * Récupère les réservations associées à une adresse e-mail.
   *
   * Utilise filter() pour sélectionner les réservations
   * dont l'adresse e-mail correspond au paramètre fourni.
   *
   * @param email Adresse e-mail utilisée pour la recherche.
   * @returns Tableau des réservations correspondantes.
   */
  getReservationsParEmail(email: string): Reservation[] {
    return this.listeReservations().filter((reservation) => reservation.email === email);
  }

  /**
   * Récupère toutes les réservations associées à un événement.
   *
   * Utilise filter() pour sélectionner les réservations
   * correspondant à l'identifiant de l'événement fourni.
   *
   * @param evenementId Identifiant de l'événement.
   * @returns Tableau des réservations de cet événement.
   */
  getReservationsParEvenement(evenementId: number): Reservation[] {
    return this.listeReservations().filter(
      (reservation) => reservation.evenementId === evenementId,
    );
  }

  /**
   * Calcule le nombre total de places réservées pour un événement.
   *
   * Utilise reduce() pour additionner le nombre de places
   * de toutes les réservations associées à cet événement.
   *
   * @param evenementId Identifiant de l'événement.
   * @returns Nombre total de places réservées.
   */
  getNombrePlacesReservees(evenementId: number): number {
    return this.getReservationsParEvenement(evenementId).reduce(
      (total, reservation) => total + reservation.nbPlaces,
      0,
    );
  }

  /**
   * Calcule le nombre de places encore disponibles pour un événement.
   *
   * Prend en compte les places déjà réservées dans les données
   * initiales ainsi que les nouvelles réservations effectuées
   * via l'application.
   *
   * Utilise Math.max() pour éviter de retourner un nombre négatif.
   *
   * @param evenementId Identifiant de l'événement.
   * @returns Nombre de places disponibles, ou 0 si l'événement
   * n'existe pas.
   */
  getPlacesDisponibles(evenementId: number): number {
    const evenement = this.evenements.getEvenementParId(evenementId);

    if (!evenement) {
      return 0;
    }

    const placesInitiales = evenement.placesReservees;
    const nouvellesReservations = this.getNombrePlacesReservees(evenementId);

    return Math.max(0, evenement.capacite - placesInitiales - nouvellesReservations);
  }

  /**
   * Vérifie si une réservation peut être effectuée
   * avant de l'ajouter à la liste des réservations.
   *
   * Contrôle successivement :
   * - L'existence de l'événement.
   * - La validité du nombre de places demandé.
   * - L'absence d'une réservation précédente du même étudiant.
   * - La validité de la date de l'événement.
   * - La disponibilité d'un nombre suffisant de places.
   *
   * Si toutes les conditions sont respectées,
   * la réservation est ajoutée à la liste.
   *
   * @param reservation Données de la réservation à créer.
   * @returns Résultat indiquant si la réservation a été acceptée
   * ou la raison de son refus.
   */
  reserver(reservation: Reservation): ResultatReservation {
    const evenement = this.evenements.getEvenementParId(reservation.evenementId);

    if (!evenement) {
      return 'event-not-found';
    }

    if (
      !Number.isInteger(reservation.nbPlaces) ||
      reservation.nbPlaces < 1 ||
      reservation.nbPlaces > 4
    ) {
      return 'invalid-quantity';
    }

    if (this.aDejaReserve(reservation.email, reservation.evenementId)) {
      return 'already-reserved';
    }

    const aujourdHui = new Date();
    aujourdHui.setHours(0, 0, 0, 0);

    const dateEvenement = new Date(evenement.date);
    dateEvenement.setHours(0, 0, 0, 0);

    if (dateEvenement < aujourdHui) {
      return 'event-passed';
    }

    if (reservation.nbPlaces > this.getPlacesDisponibles(reservation.evenementId)) {
      return 'insufficient-places';
    }

    this.ajouterReservation(reservation);

    return 'success';
  }

  /**
   * Vérifie si un étudiant possède déjà une réservation
   * pour un événement donné.
   *
   * Utilise some() pour vérifier si au moins une réservation
   * correspond à l'adresse e-mail et à l'identifiant fournis.
   *
   * @param email Adresse e-mail de l'étudiant.
   * @param evenementId Identifiant de l'événement.
   * @returns true si une réservation existe, false sinon.
   */
  aDejaReserve(email: string, evenementId: number): boolean {
    return this.listeReservations().some(
      (reservation) => reservation.email === email && reservation.evenementId === evenementId,
    );
  }

  /**
   * Cancels a reservation using its ID.
   *
   * Removing the reservation also releases its seats,
   * since available places are calculated from reservations.
   */
  /**
   * Cancels a reservation and updates LocalStorage.
   */
  annulerReservation(id: number): void {
    this.reservations.update((liste) => liste.filter((reservation) => reservation.id !== id));

    localStorage.setItem(this.storageKey, JSON.stringify(this.reservations()));
  }

  /**
   * Deletes all reservations associated with an event.
   *
   * @param evenementId Identifiant de l'événement.
   */
  supprimerReservationsParEvenement(evenementId: number): void {
    this.reservations.update((liste) =>
      liste.filter((reservation) => reservation.evenementId !== evenementId),
    );

    localStorage.setItem(this.storageKey, JSON.stringify(this.reservations()));
  }
}
