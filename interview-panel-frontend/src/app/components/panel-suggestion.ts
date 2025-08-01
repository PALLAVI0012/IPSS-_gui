import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { PanelSuggestionService } from './panel-suggestion.service';
import { PanelSuggestion } from './panel-suggestion.model';

@Component({
  selector: 'app-panel',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './panel-suggestion.html',
  styleUrls: ['./panel-suggestion.scss']
})
export class PanelSuggestionComponent {
  panelSuggestions: PanelSuggestion[] = [];
  displayedColumns: string[] = ['memberId', 'memberName', 'score', 'justification'];

  constructor(private panelService: PanelSuggestionService) {}

  /**
   *  Will use ML backend in future.
   * For now, uses dummy data from service for UI testing.
   */
  generateSuggestions(): void {
    this.panelService.getPanelSuggestions().subscribe({
      next: (data) => {
        this.panelSuggestions = data;
      },
      error: (err) => {
        console.error('Error fetching panel suggestions:', err);
      }
    });
  }

  reload(): void {
    this.panelSuggestions = [];
  }

  downloadSuggestions(): void {
    const jsonData = JSON.stringify(this.panelSuggestions, null, 2);
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'panel_suggestions.json';
    a.click();

    window.URL.revokeObjectURL(url);
  }
}
