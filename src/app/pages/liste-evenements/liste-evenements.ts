import { Component, inject } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-liste-evenements',
  styleUrl: './liste-evenements.css',
  templateUrl: './liste-evenements.html',
})
export class ListeEvenements {
  private evenements = inject(Evenements);

  protected listeEvenements = this.evenements.listeEvenements;
}
