import { Component, inject, computed } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';

/**
 * Composant responsable de l'affichage des détails
 * d'un événement dans l'application EventHub.
 *
 * Récupère l'identifiant de l'événement depuis l'URL
 * et utilise les services Evenements et Reservations
 * pour afficher les informations de l'événement
 * ainsi que le nombre de places disponibles.
 *
 * @example
 * Route : /evenements/5
 */
@Component({
  selector: 'app-detail-evenement',
  imports: [DatePipe, RouterLink, EtatPlacesPipe],
  styleUrl: './detail-evenement.css',
  templateUrl: './detail-evenement.html',
})
export class DetailEvenement {
  private router = inject(Router);
  protected session = inject(Session);

  /**
   * Instance d'ActivatedRoute permettant
   * d'accéder aux paramètres de la route actuelle.
   */
  private route = inject(ActivatedRoute);

  /**
   * Service utilisé pour rechercher les événements.
   */
  private evenements = inject(Evenements);

  /**
   * Service utilisé pour consulter les réservations
   * et calculer le nombre de places disponibles.
   */
  private reservations = inject(Reservations);

  /**
   * Identifiant numérique de l'événement récupéré
   * depuis le paramètre 'id' de l'URL.
   */
  private id = Number(this.route.snapshot.paramMap.get('id'));

  /**
   * Événement correspondant à l'identifiant récupéré.
   */
  protected evenement = this.evenements.getEvenementParId(this.id);

  /**
   * Nombre de places actuellement disponibles.
   */
  protected placesDisponibles = computed(() => this.reservations.getPlacesDisponibles(this.id));

  /**
   * Nombre total de places réservées.
   */
  protected placesReservees = computed(
    () =>
      (this.evenement?.placesReservees ?? 0) + this.reservations.getNombrePlacesReservees(this.id),
  );

  /**
   * Indique si l'étudiant connecté possède déjà
   * une réservation pour cet événement.
   */
  protected dejaReserve = computed(() => {
    const utilisateur = this.session.utilisateur();

    if (!utilisateur) {
      return false;
    }

    return this.reservations.aDejaReserve(utilisateur.email, this.id);
  });

  /**
   * Deletes the current event and its associated reservations.
   */
  supprimer(): void {
    if (!this.evenement) {
      return;
    }

    const confirmation = confirm('Voulez-vous vraiment supprimer cet événement ?');

    if (!confirmation) {
      return;
    }

    this.reservations.supprimerReservationsParEvenement(this.id);
    this.evenements.supprimerEvenement(this.id);

    this.router.navigate(['/evenements']);
  }
}
