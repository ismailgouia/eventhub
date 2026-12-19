import { Component, input, output } from '@angular/core';
import { Evenement } from '../../modeles/evenement';
import { DatePipe } from '@angular/common';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';
import { inject, computed } from '@angular/core';
import { Reservations } from '../../services/reservations';
import { RouterLink } from '@angular/router';

@Component({
  imports: [DatePipe, EtatPlacesPipe, RouterLink],
  selector: 'app-carte-evenement',
  styleUrl: './carte-evenement.css',
  templateUrl: './carte-evenement.html',
})
export class CarteEvenement {
  private reservations = inject(Reservations);
  protected placesDisponibles = computed(() =>
    this.reservations.getPlacesDisponibles(this.evenement().id),
  );
  maintenant = new Date();
  evenement = input.required<Evenement>();
  favoriClique = output<Evenement>();
}
