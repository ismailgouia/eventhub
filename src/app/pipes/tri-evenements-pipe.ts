import { Pipe, PipeTransform, inject } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { Reservations } from '../services/reservations';

@Pipe({
  name: 'triEvenements',
})
export class TriEvenementsPipe implements PipeTransform {
  private reservations = inject(Reservations);

  transform(evenements: Evenement[], critere: 'date-asc' | 'date-desc' | 'places'): Evenement[] {
    if (critere === 'date-asc') {
      return [...evenements].sort((a, b) => a.date.getTime() - b.date.getTime());
    }

    if (critere === 'date-desc') {
      return [...evenements].sort((a, b) => b.date.getTime() - a.date.getTime());
    }

    if (critere === 'places') {
      return [...evenements].sort(
        (a, b) =>
          this.reservations.getPlacesDisponibles(b.id) -
          this.reservations.getPlacesDisponibles(a.id),
      );
    }

    return evenements;
  }
}
