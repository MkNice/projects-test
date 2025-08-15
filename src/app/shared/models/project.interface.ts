export interface IProject {
    id: number;
    name: string;
    owner: string;
    deadline: string;
    status: ProjectStatus
}

export type ProjectStatus = 'Active' | 'Completed' | 'Archived';