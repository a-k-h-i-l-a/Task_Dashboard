import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { TaskModel } from '../task/task';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

export interface DialogData {
  mode: 'add' | 'edit';
  task?: TaskModel;
}

@Component({
  selector: 'app-add-task-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './add-task-dialog.html',
  styleUrls: ['./add-task-dialog.css'],
})
export class AddTaskDialog {
  form: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<AddTaskDialog>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {
    this.form = new FormGroup({
      title: new FormControl(data.task?.title || '', Validators.required),
      description: new FormControl(data.task?.description || '', Validators.required),
      dueDate: new FormControl(data.task?.dueDate || '', Validators.required),
      priority: new FormControl(data.task?.priority || '', Validators.required),
    });
  }

  save() {
    if (this.form.valid) {
      const task: TaskModel = this.form.value;
      this.dialogRef.close(task);
    }
  }
}
