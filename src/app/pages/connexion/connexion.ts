import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Session } from '../../services/session';
import { Utilisateur } from '../../modeles/utilisateur';
import { Router, ActivatedRoute } from '@angular/router';

/**
 * Composant responsable de l'authentification des utilisateurs.
 *
 * Permet à un étudiant ou à un organisateur de se connecter
 * à l'application EventHub à l'aide d'un formulaire réactif.
 *
 * Après une authentification réussie, les informations de
 * l'utilisateur sont enregistrées dans le service Session,
 * puis l'utilisateur est redirigé vers la liste des événements.
 *
 * @example
 * <app-connexion />
 */
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-connexion',
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
})
export class Connexion {
  /** Permet de récupérer les paramètres de l'URL actuelle. */
  private route = inject(ActivatedRoute);

  /** Service de navigation entre les différentes routes. */
  private router = inject(Router);

  /** Service permettant de construire et gérer le formulaire réactif. */
  private fb = inject(FormBuilder);

  /** Service centralisant les informations de l'utilisateur connecté. */
  private session = inject(Session);

  /**
   * Formulaire réactif de connexion.
   *
   * Contient deux champs :
   * - email : obligatoire et doit respecter le format d'un email.
   * - motDePasse : obligatoire.
   *
   * Le formulaire utilise nonNullable pour éviter les valeurs null
   * dans les champs de type chaîne de caractères.
   */
  protected formulaireConnexion = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', Validators.required],
  });

  /** Message affiché lorsque les identifiants sont incorrects. */
  protected messageErreur = '';

  /**
   * Vérifie les identifiants et connecte l'utilisateur.
   *
   * La méthode vérifie d'abord la validité du formulaire,
   * puis compare les identifiants avec les comptes de démonstration.
   *
   * Si les identifiants sont incorrects, un message d'erreur
   * est affiché.
   *
   * En cas de succès, l'utilisateur est enregistré dans le service
   * Session et redirigé vers la page des événements.
   *
   * @returns void
   */
  protected connecter(): void {
    if (this.formulaireConnexion.invalid) {
      return;
    }

    const { email, motDePasse } = this.formulaireConnexion.getRawValue();

    let utilisateur: Utilisateur | null = null;

    if (email === 'etudiant@iset.tn' && motDePasse === 'etudiant123') {
      utilisateur = {
        email,
        nom: 'Étudiant',
        role: 'etudiant',
      };
    } else if (email === 'club@iset.tn' && motDePasse === 'club123') {
      utilisateur = {
        email,
        nom: 'Club Informatique',
        role: 'organisateur',
      };
    }

    if (!utilisateur) {
      this.messageErreur = 'Email ou mot de passe incorrect.';
      return;
    }

    this.session.connecter(utilisateur);
    this.messageErreur = '';

    // Récupère la destination initialement demandée.
    const retour = this.route.snapshot.queryParamMap.get('retour');

    // Accepte uniquement les chemins internes à l'application.
    const destination =
      retour?.startsWith('/') && !retour.startsWith('//') ? retour : '/evenements';

    this.router.navigateByUrl(destination);
  }
}
