import { Component, inject, computed } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Reservations } from '../../services/reservations';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, Validators } from '@angular/forms';
import { Session } from '../../services/session';
import { Reservation } from '../../modeles/reservation';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';

/**
 * Composant responsable de l'affichage des détails
 * d'un événement dans l'application EventHub.
 *
 * Récupère l'identifiant de l'événement depuis l'URL
 * et utilise les services Evenements et Reservations
 * pour afficher les informations de l'événement
 * ainsi que le nombre de places disponibles.
 *
 * @example
 * Route : /evenements/5
 */
@Component({
  imports: [DatePipe, RouterLink, ReactiveFormsModule, EtatPlacesPipe],
  selector: 'app-detail-evenement',
  styleUrl: './detail-evenement.css',
  templateUrl: './detail-evenement.html',
})
export class DetailEvenement {
  protected session = inject(Session);

  private fb = inject(FormBuilder);
  protected formulaireReservation = this.fb.group({
    nbPlaces: this.fb.nonNullable.control(1, [
      Validators.required,
      Validators.min(1),
      Validators.pattern('^[0-9]+$'),
    ]),
  });
  /**
   * Instance d'ActivatedRoute permettant
   * d'accéder aux paramètres de la route actuelle.
   *
   * @private
   */
  private route = inject(ActivatedRoute);

  /**
   * Instance du service Evenements utilisée
   * pour rechercher les événements.
   *
   * @private
   */
  private evenements = inject(Evenements);

  /**
   * Instance du service Reservations utilisée
   * pour consulter les réservations et calculer
   * le nombre de places encore disponibles.
   *
   * @private
   */
  private reservations = inject(Reservations);

  /**
   * Identifiant numérique de l'événement récupéré
   * depuis le paramètre 'id' de l'URL.
   *
   * @private
   */
  private id = Number(this.route.snapshot.paramMap.get('id'));

  /**
   * Contient l'événement correspondant à l'identifiant
   * récupéré depuis la route.
   *
   * Accessible depuis le template HTML.
   */
  protected evenement = this.evenements.getEvenementParId(this.id);

  /**
   * Signal calculé contenant le nombre de places
   * actuellement disponibles pour cet événement.
   *
   * Sa valeur est automatiquement recalculée
   * lorsque les réservations changent.
   *
   * Accessible depuis le template HTML.
   */
  protected placesDisponibles = computed(() => this.reservations.getPlacesDisponibles(this.id));

  protected placesReservees = computed(
    () =>
      (this.evenement?.placesReservees ?? 0) + this.reservations.getNombrePlacesReservees(this.id),
  );
  /**
   * Indique si l'étudiant connecté possède déjà
   * une réservation pour cet événement.
   */
  protected dejaReserve = computed(() => {
    const utilisateur = this.session.utilisateur();

    if (!utilisateur) {
      return false;
    }

    return this.reservations.aDejaReserve(utilisateur.email, this.id);
  });

  protected reserver(): void {
    const utilisateur = this.session.utilisateur();

    if (!utilisateur || utilisateur.role !== 'etudiant') {
      return;
    }

    if (this.formulaireReservation.invalid || !this.evenement) {
      return;
    }

    const nbPlaces = this.formulaireReservation.getRawValue().nbPlaces;
    const email = utilisateur.email;
    const id = Date.now();
    const reservation: Reservation = {
      id,
      evenementId: this.id,
      email,
      nbPlaces,
      telephone: '',
      dateReservation: new Date(),
    };
    const resultat = this.reservations.reserver(reservation);
    switch (resultat) {
      case 'success':
        this.messageReservation = 'Votre réservation a été effectuée avec succès !';
        this.formulaireReservation.reset();
        break;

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

  protected messageReservation = '';
}
