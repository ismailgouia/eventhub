import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validates that an event date is in the future.
 */
export function dateFuture(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const date = new Date(control.value);

    if (!control.value || isNaN(date.getTime())) {
      return null;
    }

    return date > new Date() ? null : { dateFuture: true };
  };
}
