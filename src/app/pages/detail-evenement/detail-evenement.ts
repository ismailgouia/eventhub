import { Component, inject, computed } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';

/**
 * Component responsible for displaying the details of an event
 * in the EventHub application.
 *
 * Retrieves the event ID from the current URL and uses the
 * Evenements and Reservations services to display event information,
 * calculate available places, and check the user's reservation status.
 *
 * It also provides the functionality to delete an event
 * and its associated reservations.
 *
 * @example
 * Route: /evenements/5
 */
@Component({
  // HTML selector used to include this component in another template.
  selector: 'app-detail-evenement',

  // Pipes and directives used in the component template.
  imports: [DatePipe, RouterLink, EtatPlacesPipe],

  // CSS stylesheet associated with this component.
  styleUrl: './detail-evenement.css',

  // HTML template containing the event details.
  templateUrl: './detail-evenement.html',
})
export class DetailEvenement {
  /**
   * Injects the Angular Router to perform programmatic navigation.
   */
  private router = inject(Router);

  /**
   * Injects the Session service to access the current user's information.
   *
   * Protected visibility allows the component template to access
   * this property.
   */
  protected session = inject(Session);

  /**
   * Injects ActivatedRoute to access parameters
   * from the currently activated route.
   */
  private route = inject(ActivatedRoute);

  /**
   * Injects the Evenements service to retrieve and manage events.
   */
  private evenements = inject(Evenements);

  /**
   * Injects the Reservations service to retrieve and manage reservations.
   */
  private reservations = inject(Reservations);

  /**
   * Retrieves the event ID from the URL parameter named 'id'
   * and converts it from a string to a number.
   *
   * @example
   * URL: /evenements/5
   * Result: 5
   */
  private id = Number(this.route.snapshot.paramMap.get('id'));

  /**
   * Retrieves the event corresponding to the ID obtained from the URL.
   *
   * Returns the event if it exists, or undefined otherwise.
   */
  protected evenement = this.evenements.getEvenementParId(this.id);

  /**
   * Computed signal representing the number of available places
   * for the current event.
   *
   * Automatically recalculates when reactive dependencies
   * read by getPlacesDisponibles() change.
   */
  protected placesDisponibles = computed(() => this.reservations.getPlacesDisponibles(this.id));

  /**
   * Computed signal representing the total number of reserved places.
   *
   * Combines the event's existing reserved places with the number
   * of places reserved through the Reservations service.
   *
   * The nullish coalescing operator (??) provides 0 as a fallback
   * if the event or its reserved-place count is undefined.
   */
  protected placesReservees = computed(
    () =>
      (this.evenement?.placesReservees ?? 0) + this.reservations.getNombrePlacesReservees(this.id),
  );

  /**
   * Computed signal indicating whether the currently connected
   * student has already made a reservation for this event.
   *
   * Returns false if no user is authenticated.
   * Otherwise, checks for an existing reservation using
   * the user's email and the current event ID.
   */
  protected dejaReserve = computed(() => {
    const utilisateur = this.session.utilisateur();

    // No authenticated user means there is no reservation to check.
    if (!utilisateur) {
      return false;
    }

    return this.reservations.aDejaReserve(utilisateur.email, this.id);
  });

  /**
   * Deletes the current event and all reservations associated with it.
   *
   * Before deletion:
   * - Checks that the event exists.
   * - Requests confirmation from the user.
   *
   * After confirmation:
   * - Deletes the event's associated reservations.
   * - Deletes the event itself.
   * - Redirects the user to the events list.
   *
   * @returns void
   */
  supprimer(): void {
    // Stop execution if the event does not exist.
    if (!this.evenement) {
      return;
    }

    // Ask the user to confirm the deletion.
    const confirmation = confirm('Voulez-vous vraiment supprimer cet événement ?');

    // Cancel the operation if the user does not confirm.
    if (!confirmation) {
      return;
    }

    // Delete all reservations associated with this event.
    this.reservations.supprimerReservationsParEvenement(this.id);

    // Delete the event from the events service.
    this.evenements.supprimerEvenement(this.id);

    // Redirect the user to the events list.
    this.router.navigate(['/evenements']);
  }
}
