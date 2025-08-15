import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IProject } from '../../../models/project.interface';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-create-project',
  imports: [ReactiveFormsModule],
  templateUrl: './create-project.component.html',
  styleUrl: './create-project.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CreateProjectComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<CreateProjectComponent, Omit<IProject, 'id'>>);

  public form: FormGroup = this.fb.group({
    name: ['', Validators.required],
    owner: ['', Validators.required],
    deadline: ['', Validators.required],
    status: ['Active', Validators.required]
  });

  public close(): void {
    this.dialogRef.close();
  }

  public submit(): void {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.value as Omit<IProject, 'id'>);
  }
}
