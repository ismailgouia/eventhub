import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Vérifie que le nom complet contient au moins deux mots.
 */
export function nomCompletValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const nom = String(control.value ?? '').trim();

    if (!nom) {
      return null;
    }

    const mots = nom.split(/\s+/);

    return mots.length >= 2 ? null : { nomCompletInvalide: true };
  };
}
