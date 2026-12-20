import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Vérifie que le nombre de places demandé
 * ne dépasse pas le nombre de places disponibles.
 *
 * @param getPlacesDisponibles Fonction qui retourne
 * le nombre actuel de places disponibles.
 */
export function placesDisponiblesValidator(getPlacesDisponibles: () => number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const nbPlaces = Number(control.value);
    const disponibles = getPlacesDisponibles();

    if (!control.value) {
      return null;
    }

    return nbPlaces <= disponibles
      ? null
      : {
          placesInsuffisantes: {
            disponibles,
            demandees: nbPlaces,
          },
        };
  };
}
