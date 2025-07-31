import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PanelSuggestionService } from './panel-suggestion.service';
import { PanelSuggestion } from './panel-suggestion.model';

import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-panel-suggestion',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatIconModule
  ],
  templateUrl: './panel-suggestion.html',
  styleUrls: ['./panel-suggestion.scss']
})
export class PanelSuggestionComponent implements OnInit {
  suggestions: PanelSuggestion[] = [];

  constructor(private service: PanelSuggestionService) {}

  ngOnInit(): void {
    this.suggestions = this.service.getSuggestions();
  }

  // Placeholder: When ML API is available, replace this call with backend fetch
}
