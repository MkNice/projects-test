import { Routes } from '@angular/router';

export const routes: Routes = [{
    path: 'projects',
    loadComponent: () => import('./features/project-page.component/project-page.component').then(m => m.ProjectPageComponent)
},
{
    path: 'projects/:id',
    loadComponent: () => import('./features/project-page.component/components/project-details.component/project-details.component').then(m => m.ProjectDetailsComponent)
},
{
    path: 'projects/:id/kanban',
    loadComponent: () => import('./features/kanban.component/kanban.component').then(m => m.KanbanComponent)
},
{
    path: '',
    redirectTo: 'projects',
    pathMatch: 'full'
}
];
