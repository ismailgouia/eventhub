import { Component, computed, inject } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { signal } from '@angular/core';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements-pipe';
import { Categorie, Evenement } from '../../modeles/evenement';
import { TriEvenementsPipe } from '../../pipes/tri-evenements-pipe';

@Component({
  imports: [CarteEvenement, FiltreEvenementsPipe, TriEvenementsPipe],
  selector: 'app-liste-evenements',
  styleUrl: './liste-evenements.css',
  templateUrl: './liste-evenements.html',
})
export class ListeEvenements {
  protected critereTri = signal<'date-asc' | 'date-desc' | 'places'>('date-asc');

  protected categorieSelectionnee = signal<Categorie | 'toutes'>('toutes');

  private evenements = inject(Evenements);

  protected listeEvenements = this.evenements.listeEvenements;

  protected recherche = signal('');

  protected favoris = signal<Evenement[]>([]);

  ajouterFavori(evenement: Evenement): void {
    this.favoris.update((liste) => {
      if (liste.some((favori) => favori.id === evenement.id)) {
        return liste;
      }

      return [...liste, evenement];
    });
  }

  protected evenementsRecommandes = computed(() =>
    [...this.listeEvenements()]
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 3),
  );
}
