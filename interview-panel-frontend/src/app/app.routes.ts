import { Routes } from '@angular/router';
import { LayoutComponent } from './components/layout'; 

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,  
    children: [
      {
        path: 'candidates',
        loadComponent: () =>
          import('./components/candidates').then(m => m.CandidatesComponent),
      },
      {
        path: 'members',
        loadComponent: () =>
          import('./components/members').then(m => m.MembersComponent),
      },
      {
        path: 'constitution',
        loadComponent: () =>
          import('./components/constitution').then(m => m.ConstitutionComponent),
      },
      {
        path: 'configuration',
        loadComponent: () =>
          import('./components/configuration').then(m => m.ConfigurationComponent),
      },
      {
        path: 'panel-suggestion',
        loadComponent: () =>
          import('./components/panel-suggestion').then(m => m.PanelSuggestionComponent),
      },
      { path: '', redirectTo: 'candidates', pathMatch: 'full' },
    ],
  },
];
