import { Component, computed, effect, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomCompletValidator } from '../../validators/nom-complet';
import { placesDisponiblesValidator } from '../../validators/places-disponibles';
import { Reservation } from '../../modeles/reservation';

/**
 * Composant responsable de la réservation
 * de places pour un événement.
 */
@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class ReservationPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  private evenements = inject(Evenements);
  private reservations = inject(Reservations);
  protected session = inject(Session);

  /**
   * Identifiant de l'événement récupéré depuis l'URL.
   */
  private id = Number(this.route.snapshot.paramMap.get('id'));

  /**
   * Événement correspondant à l'identifiant récupéré.
   */
  protected evenement = this.evenements.getEvenementParId(this.id);

  /**
   * Nombre de places encore disponibles pour l'événement.
   *
   * La valeur est recalculée automatiquement lorsque
   * les réservations sont modifiées.
   */
  protected placesDisponibles = computed(() => this.reservations.getPlacesDisponibles(this.id));

  /**
   * Formulaire de réservation.
   *
   * Les champs sont initialisés avec les informations
   * de l'étudiant connecté lorsque celles-ci sont disponibles.
   */
  protected formulaireReservation = this.fb.nonNullable.group({
    nomComplet: [
      this.session.utilisateur()?.nom ?? '',
      [Validators.required, nomCompletValidator()],
    ],

    telephone: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],

    nbPlaces: [
      1,
      [
        Validators.required,
        Validators.min(1),
        Validators.max(4),
        placesDisponiblesValidator(() => this.placesDisponibles()),
      ],
    ],

    acceptationReglement: [false, Validators.requiredTrue],
  });

  /**
   * Met à jour la validation du nombre de places
   * lorsque les places disponibles changent.
   */
  private revalidationPlaces = effect(() => {
    this.placesDisponibles();

    this.formulaireReservation.controls.nbPlaces.updateValueAndValidity({
      emitEvent: false,
    });
  });

  /**
   * Message affiché après la tentative de réservation.
   */
  protected messageReservation = '';

  /**
   * Indique si la réservation a été effectuée avec succès.
   */
  protected reservationReussie = false;

  /**
   * Valide le formulaire et effectue la réservation.
   */
  protected reserver(): void {
    const utilisateur = this.session.utilisateur();

    // Seuls les étudiants peuvent réserver.
    if (!utilisateur || utilisateur.role !== 'etudiant') {
      return;
    }

    // Vérifie les champs du formulaire.
    if (this.formulaireReservation.invalid) {
      this.formulaireReservation.markAllAsTouched();
      return;
    }

    // Vérifie que l'événement existe.
    if (!this.evenement) {
      this.messageReservation = 'Événement introuvable.';
      return;
    }

    const valeurs = this.formulaireReservation.getRawValue();

    const reservation: Reservation = {
      id: Date.now(),
      evenementId: this.id,
      email: utilisateur.email,
      nbPlaces: valeurs.nbPlaces,
      telephone: valeurs.telephone,
      dateReservation: new Date(),
    };

    const resultat = this.reservations.reserver(reservation);

    if (resultat === 'success') {
      this.reservationReussie = true;
      this.messageReservation = 'Votre réservation a été effectuée avec succès !';
      return;
    }

    this.reservationReussie = false;

    switch (resultat) {
      case 'already-reserved':
        this.messageReservation = 'Vous avez déjà réservé cet événement.';
        break;

      case 'event-passed':
        this.messageReservation = 'Cet événement est déjà passé.';
        break;

      case 'insufficient-places':
        this.messageReservation = 'Le nombre de places disponibles est insuffisant.';
        break;

      case 'invalid-quantity':
        this.messageReservation = 'Veuillez saisir un nombre de places valide.';
        break;

      case 'event-not-found':
        this.messageReservation = 'Événement introuvable.';
        break;
    }
  }
}
