import { Component, computed, inject } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-tableau-de-bord-organisateur',
  imports: [],
  styleUrl: './tableau-de-bord-organisateur.css',
  templateUrl: './tableau-de-bord-organisateur.html',
})
export class TableauDeBordOrganisateur {
  private evenements = inject(Evenements);
  private reservations = inject(Reservations);

  protected nombreEvenements = computed(() => this.evenements.listeEvenements().length);

  protected nombreReservations = computed(() => this.reservations.listeReservations().length);

  protected nombrePlacesReservees = computed(() =>
    this.reservations
      .listeReservations()
      .reduce((total, reservation) => total + reservation.nbPlaces, 0),
  );

  protected statistiquesEvenements = computed(() =>
    this.evenements.listeEvenements().map((evenement) => ({
      evenement,
      placesReservees:
        evenement.placesReservees + this.reservations.getNombrePlacesReservees(evenement.id),
      placesDisponibles: this.reservations.getPlacesDisponibles(evenement.id),
    })),
  );
}
