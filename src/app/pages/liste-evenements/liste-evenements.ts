import { Component, inject } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { signal } from '@angular/core';
import { Evenement } from '../../modeles/evenement';

@Component({
  imports: [CarteEvenement],
  selector: 'app-liste-evenements',
  styleUrl: './liste-evenements.css',
  templateUrl: './liste-evenements.html',
})
export class ListeEvenements {
  private evenements = inject(Evenements);

  protected listeEvenements = this.evenements.listeEvenements;

  protected favoris = signal<Evenement[]>([]);

  ajouterFavori(evenement: Evenement): void {
    this.favoris.update((liste) => {
      if (liste.some((favori) => favori.id === evenement.id)) {
        return liste;
      }

      return [...liste, evenement];
    });
  }
}
