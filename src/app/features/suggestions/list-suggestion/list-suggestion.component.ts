import { Component } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent {

searchTerm: string = '';


favoris: Suggestion[] = [];


suggestions: Suggestion[] = [
{
id: 1,
title: 'Organiser une journée team building',
description: 'Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de léquipe.',
category: 'Événements',
date: new Date('2025-01-20'),
status: 'acceptee',
nbLikes:10
},
{
id: 2,
title: 'Améliorer le système de réservation',
description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
category: 'Technologie',
date: new Date('2025-01-15'),
status: 'refusee',
nbLikes:0
},
{
id: 3,
title: 'Créer un système de récompenses',
description: 'Mise en place dun programme de récompenses pour motiver les employés et reconnaître leurs efforts.',
category: 'Ressources Humaines',
date: new Date('2025-01-25'),
status: 'refusee',
nbLikes:0
},
{
id: 4,
title: 'Moderniser linterface utilisateur',
description: 'Refonte complète de linterface utilisateur pour une meilleure expérience utilisateur.',
category: 'Technologie',
date: new Date('2025-01-30'),
status: 'en_attente',
nbLikes:0
},
];

myList: Suggestion[] = this.suggestions;


constructor(private router: Router, private activatedRoute: ActivatedRoute) {

 }
 ngOnInit() {
  // Vérifier si une nouvelle suggestion a été ajoutée via le formulaire
   this.suggestions.push(history.state.newSuggestion); // Ajouter la nouvelle suggestion à la liste

 }

onLike(suggestion: Suggestion) {
    suggestion.nbLikes++;
    
  }

ajouterAuxFavoris(suggestion: Suggestion) {
  // On vérifie si la suggestion n'est pas déjà dans les favoris
  const existe = this.favoris.find(f => f.id === suggestion.id);

  if (!existe) {
    this.favoris.push(suggestion);
    console.log('Ajouté aux favoris :', suggestion.title);
  } else {
    // Optionnel : l'enlever s'il existe déjà (toggle)
    this.favoris = this.favoris.filter(f => f.id !== suggestion.id);
  }
}


rechercher(){
  if(this.searchTerm !=""){
  this.myList = this.suggestions.filter(suggestion => suggestion.title.toLowerCase().includes(this.searchTerm.toLowerCase()) || 
  suggestion.category.toLowerCase().includes(this.searchTerm.toLowerCase()));

}else{
  this.myList = this.suggestions;
}
}




showDetails(suggestion: Suggestion) {
  this.router.navigate(['/suggestions', suggestion.id], { state: { suggestion } });


}


showForm() {
  this.router.navigate(['/suggestions/add']);

}
}
