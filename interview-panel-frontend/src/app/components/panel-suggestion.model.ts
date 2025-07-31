export interface PanelSuggestion {
  candidateId: string;
  candidateName: string;
  suggestedPanel: {
    memberId: string;
    memberName: string;
    score: number;
    justification: string;
  }[];
}
