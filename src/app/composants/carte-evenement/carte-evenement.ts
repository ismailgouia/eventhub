import { Component, input, output } from '@angular/core';
import { Evenement } from '../../modeles/evenement';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-carte-evenement',
  styleUrl: './carte-evenement.css',
  templateUrl: './carte-evenement.html',
})
export class CarteEvenement {
  maintenant = new Date();
  evenement = input.required<Evenement>();
  favoriClique = output<Evenement>();
}
