import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { dateFuture } from '../../validators/date-future';
import { Categorie, Evenement } from '../../modeles/evenement';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-modifier-evenement',
  styleUrl: './modifier-evenement.css',
  templateUrl: './modifier-evenement.html',
})
export class ModifierEvenement implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private evenements = inject(Evenements);

  private evenement!: Evenement;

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

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    const evenement = this.evenements.getEvenementParId(id);

    if (!evenement) {
      this.router.navigate(['/not-found']);
      return;
    }

    this.evenement = evenement;

    const date = new Date(evenement.date);
    const dateFormatee = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0'),
    ].join('-');

    this.formulaire.patchValue({
      titre: evenement.titre,
      description: evenement.description,
      categorie: evenement.categorie,
      club: evenement.club,
      lieu: evenement.lieu,
      date: dateFormatee,
      capacite: evenement.capacite,
      gratuit: evenement.gratuit,
    });
  }

  /**
   * Saves the modifications and redirects to the event detail page.
   */
  enregistrer(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const valeurs = this.formulaire.getRawValue();

    const evenementModifie: Evenement = {
      ...valeurs,
      id: this.evenement.id,
      placesReservees: this.evenement.placesReservees,
      categorie: valeurs.categorie as Categorie,
      date: new Date(valeurs.date),
    };

    this.evenements.modifierEvenement(evenementModifie);

    this.router.navigate(['/evenements', this.evenement.id]);
  }
}
