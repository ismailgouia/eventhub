import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Session } from '../../services/session';
import { Utilisateur } from '../../modeles/utilisateur';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-connexion',
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
})
export class Connexion {
  private router = inject(Router);

  private fb = inject(FormBuilder);
  private session = inject(Session);

  protected formulaireConnexion = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', Validators.required],
  });

  protected messageErreur = '';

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

    this.router.navigate(['/evenements']);
  }
}
