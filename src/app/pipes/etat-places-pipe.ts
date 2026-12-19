import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'etatPlaces',
})
export class EtatPlacesPipe implements PipeTransform {
  transform(placesDisponibles: number, seuil: number = 5): string {
    if (placesDisponibles <= 0) {
      return 'Complet';
    }

    if (placesDisponibles === 1) {
      return 'Dernière place !';
    }

    if (placesDisponibles <= seuil) {
      return `Plus que ${placesDisponibles} places`;
    }

    return `${placesDisponibles} places disponibles`;
  }
}
