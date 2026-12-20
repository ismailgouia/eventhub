import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { dateFuture } from '../../validators/date-future';
import { Categorie, Evenement } from '../../modeles/evenement';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-nouvel-evenement',
  styleUrl: './nouvel-evenement.css',
  templateUrl: './nouvel-evenement.html',
})
export class NouvelEvenement {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private evenements = inject(Evenements);

  protected formulaire = this.fb.nonNullable.group({
    titre: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(60)]],

    description: ['', [Validators.required, Validators.minLength(20)]],

    categorie: ['atelier'],
    club: ['', Validators.required],
    lieu: ['', Validators.required],
    date: ['', [Validators.required, dateFuture()]],

    capacite: [5, [Validators.required, Validators.min(5), Validators.pattern(/^[0-9]+$/)]],

    gratuit: [false],
  });

  protected categories: Categorie[] = ['atelier', 'conference', 'competition', 'sortie'];

  /**
   * Publishes a new event and redirects to its detail page.
   */
  publier(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const valeurs = this.formulaire.getRawValue();

    const nouvelEvenement: Omit<Evenement, 'id' | 'placesReservees'> = {
      ...valeurs,
      categorie: valeurs.categorie as Categorie,
      date: new Date(valeurs.date),
    };

    const id = this.evenements.ajouterEvenement(nouvelEvenement);

    this.router.navigate(['/evenements', id]);
  }
}
