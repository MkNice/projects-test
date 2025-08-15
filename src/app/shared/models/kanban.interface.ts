import { Signal } from "@angular/core";
import { TaskStatus, ITask } from "./task.interface";

export interface KanbanColumnVM {
    id: string;
    title: string;
    status: TaskStatus;
    items: Signal<ITask[]>;
}
