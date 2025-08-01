import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PanelSuggestion } from './panel-suggestion.model';

@Injectable({ providedIn: 'root' })
export class PanelSuggestionService {
  constructor() {}

  /**
   * 🔁 This method will later call the ML backend API to fetch real-time suggestions.
   * For now, it returns dummy static data to support frontend development and testing.
   */
  getPanelSuggestions(): Observable<PanelSuggestion[]> {
    const dummyData: PanelSuggestion[] = [
      {
        candidateId: 'C101',
        candidateName: 'Alice Sharma',
        suggestedPanel: [
          {
            memberId: 'M201',
            memberName: 'Dr. Rahul Mehta',
            score: 89,
            justification: 'Expert in AI, matched skills and experience level'
          },
          {
            memberId: 'M204',
            memberName: 'Ms. Neha Kapoor',
            score: 85,
            justification: 'Strong background in data analysis and panel experience'
          }
        ]
      },
      {
        candidateId: 'C102',
        candidateName: 'Ravi Verma',
        suggestedPanel: [
          {
            memberId: 'M205',
            memberName: 'Mr. Ankit Raj',
            score: 82,
            justification: 'Aligned with required tech stack and job level'
          }
        ]
      },
      {
        candidateId: 'C103',
        candidateName: 'Sneha Nair',
        suggestedPanel: [
          {
            memberId: 'M207',
            memberName: 'Dr. Priya Desai',
            score: 91,
            justification: 'Strong ML background and past interview experience'
          },
          {
            memberId: 'M209',
            memberName: 'Mr. Vivek Singh',
            score: 86,
            justification: 'Good cultural fit and matched domain expertise'
          }
        ]
      }
    ];

    //  Replace with actual MLAPI 
    
    
    return of(dummyData);
  }
}
