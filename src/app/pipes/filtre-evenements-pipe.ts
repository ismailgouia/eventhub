import { Pipe, PipeTransform } from '@angular/core';
import { Categorie, Evenement } from '../modeles/evenement';

@Pipe({
  name: 'filtreEvenements',
})
export class FiltreEvenementsPipe implements PipeTransform {
  transform(
    evenements: Evenement[],
    recherche: string,
    categorie: Categorie | 'toutes',
  ): Evenement[] {
    const terme = recherche.trim().toLowerCase();

    return evenements.filter((evenement) => {
      const correspondRecherche =
        evenement.titre.toLowerCase().includes(terme) ||
        evenement.club.toLowerCase().includes(terme);

      const correspondCategorie = categorie === 'toutes' || evenement.categorie === categorie;

      return correspondRecherche && correspondCategorie;
    });
  }
}
