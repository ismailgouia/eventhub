import { Component, input, output, inject, computed } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Evenement } from '../../modeles/evenement';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';
import { Reservations } from '../../services/reservations';

/**
 * Component responsible for displaying an event as a card.
 *
 * Receives event information from its parent component,
 * calculates the number of available places, and exposes
 * an output to notify the parent about favorite interactions.
 */
@Component({
  // Pipes and directives used in the component template.
  imports: [DatePipe, EtatPlacesPipe, RouterLink],

  // HTML selector used to include this component in another template.
  selector: 'app-carte-evenement',

  // CSS stylesheet associated with this component.
  styleUrl: './carte-evenement.css',

  // HTML template defining the component's visual structure.
  templateUrl: './carte-evenement.html',
})
export class CarteEvenement {
  /**
   * Injects the Reservations service.
   * Provides access to reservation-related operations.
   */
  private reservations = inject(Reservations);

  /**
   * Computed signal representing the number of available places
   * for the currently displayed event.
   *
   * Recalculates when the event ID or any reactive signal read
   * by getPlacesDisponibles() changes.
   */
  protected placesDisponibles = computed(() =>
    this.reservations.getPlacesDisponibles(this.evenement().id),
  );

  /**
   * Stores the current date and time when the component instance
   * is initialized.
   *
   * This is a regular property, not a reactive clock.
   */
  maintenant = new Date();

  /**
   * Required input signal containing the event information.
   * The value is provided by the parent component.
   *
   * @type Evenement
   */
  evenement = input.required<Evenement>();

  /**
   * Output used to notify the parent component about a favorite
   * interaction involving this event.
   *
   * The emitted value contains the corresponding event.
   *
   * @type Evenement
   */
  favoriClique = output<Evenement>();
}
