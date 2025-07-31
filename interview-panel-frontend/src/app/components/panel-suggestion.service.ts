import { Injectable } from '@angular/core';
import { PanelSuggestion } from './panel-suggestion.model';

@Injectable({ providedIn: 'root' })
export class PanelSuggestionService {
  private suggestions: PanelSuggestion[] = [
    {
      candidateId: 'cand001',
      candidateName: 'Aarav Mehta',
      suggestedPanel: [
        {
          memberId: 'mem101',
          memberName: 'Dr. Neha Sharma',
          score: 92.3,
          justification: 'Strong match on domain expertise and past project overlap'
        },
        {
          memberId: 'mem105',
          memberName: 'Rahul Kapoor',
          score: 87.6,
          justification: 'High alignment in technical stack and team fit'
        }
      ]
    }
    // Placeholder for ML-generated panel data
  ];

  getSuggestions(): PanelSuggestion[] {
    return this.suggestions;
  }

  // Placeholder: Replace with API call when ML model is integrated
}
