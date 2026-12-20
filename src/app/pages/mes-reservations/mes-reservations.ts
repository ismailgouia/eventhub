import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Reservations } from '../../services/reservations';
import { Evenements } from '../../services/evenements';
import { Session } from '../../services/session';
import { Reservation } from '../../modeles/reservation';

@Component({
  imports: [DatePipe],
  selector: 'app-mes-reservations',
  styleUrl: './mes-reservations.css',
  templateUrl: './mes-reservations.html',
})
export class MesReservations {
  private reservations = inject(Reservations);
  private evenements = inject(Evenements);
  protected session = inject(Session);

  /**
   * Returns only the reservations belonging to the
   * currently connected user.
   */
  protected mesReservations = computed(() => {
    const utilisateur = this.session.utilisateur();

    return utilisateur ? this.reservations.getReservationsParEmail(utilisateur.email) : [];
  });

  /**
   * Retrieves the event associated with a reservation.
   */
  protected getEvenement(reservation: Reservation) {
    return this.evenements.getEvenementParId(reservation.evenementId);
  }

  /**
   * Cancels a reservation and updates the reservations list.
   */
  protected annulerReservation(id: number): void {
    this.reservations.annulerReservation(id);
  }
}
