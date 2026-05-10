import { Component,OnInit } from '@angular/core';
import { FormGroup,FormControl,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent implements OnInit {


categories: string[] = [
'Infrastructure et bâtiments',
'Technologie et services numériques',
'Restauration et cafétéria',
'Hygiène et environnement',
'Transport et mobilité',
'Activités et événements',
'Sécurité',
'Communication interne',
'Accessibilité',
'Autre'
];


suggestion! :FormGroup;

constructor( private router: Router) {
}

ngOnInit(): void {
const dateActuelle = new Date().toLocaleDateString('fr-FR'); 

    this.suggestion = new FormGroup({
      title: new FormControl('', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern('^[A-Z][a-zA-Z ]*$') 
      ]),
      description: new FormControl('', [
        Validators.required,
        Validators.minLength(30)
      ]),
      category: new FormControl(null, [Validators.required]),
      // Champs en lecture seule
      date: new FormControl({ value: dateActuelle, disabled: false }), 
      status: new FormControl({ value: "en_attente", disabled: false }) 
    });
  }
  add(data: any) {
      const nouvelleSuggestion = {...data,
        nbLikes: 0, // Valeur par défaut
        id: Math.floor(Math.random() * 1000) //
      };

      console.log('Ajout de la suggestion :', data);
      
      this.router.navigate(['/suggestions'], { state: { newSuggestion: nouvelleSuggestion } }); 
    }
  }




