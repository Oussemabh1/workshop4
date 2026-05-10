import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrl: './suggestion-details.component.css'
})
export class SuggestionDetailsComponent {

suggestion: any;

constructor(private activatedRoute: ActivatedRoute) {
}

ngOnInit(): void {
 this.suggestion = history.state.suggestion;  


}}
