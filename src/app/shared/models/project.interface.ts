export interface IProject {
    id: number;
    name: string;
    owner: string;
    deadline: string;
    status: ProjectStatus
}

export type ProjectStatus = 'Active' | 'Completed' | 'Archived';
export type ProjectRtEvent =
  | { type: 'add'; payload: Omit<IProject, 'id'> }
  | { type: 'status'; id: string; status: ProjectStatus };