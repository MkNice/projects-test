import { IProject } from '../../shared/models/project.interface';

export const PROJECTS_MOCK: IProject[] = [
    { id: 1, name: 'Website Redesign', owner: 'Alice Smith', deadline: '2025-10-15', status: 'Active' },
    { id: 2, name: 'Mobile App', owner: 'Mark Lee', deadline: '2025-08-30', status: 'Completed' },
    { id: 3, name: 'Landing Page', owner: 'John Doe', deadline: '2025-09-30', status: 'Archived' },
];
