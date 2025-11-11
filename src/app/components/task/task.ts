
import { Component, inject, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AddTaskDialog } from '../add-task-dialog/add-task-dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

export interface TaskModel {
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
}
@Component({
  selector: 'app-task',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {

  search: string = '';
  statusFilter: string = 'All Statuses';
  sortOption: string = 'Sort by Due Date (Asc)';
  tasks = signal<TaskModel[]>([]);

  constructor(private dialog: MatDialog, private router: Router) {
    if (typeof window !== 'undefined') {
      const savedTasks = localStorage.getItem('tasks');
      this.tasks.set(savedTasks ? JSON.parse(savedTasks) : [
        { title: 'Setup Project', description: 'Initialize React project with TypeScript and Tailwind.', priority: 'High', dueDate: '28/07/2024' },
        { title: 'Create Components', description: 'Build all necessary UI components.', priority: 'High', dueDate: '29/07/2024' },
        { title: 'Implement State Management', description: 'Use hooks for state and data transitions.', priority: 'Medium', dueDate: '30/07/2024' },
        { title: 'Deploy to Production', description: 'Deploy the final production.', priority: 'Low', dueDate: '31/08/2024' },
      ]);
    }
  }

  get filteredTasks() {
    let tasks = this.tasks();
    if (this.search) {
      tasks = tasks.filter(task =>
        task.title.toLowerCase().includes(this.search.toLowerCase())
      );
    }

    if (this.statusFilter !== 'All Statuses') {
      tasks = tasks.filter(task => task.priority === this.statusFilter);
    }

    if (this.sortOption === 'Sort by Due Date (Asc)') {
      tasks = tasks.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
    } else if (this.sortOption === 'Sort by Due Date (Desc)') {
      tasks = tasks.sort((a, b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime());
    } else if (this.sortOption === 'Sort by Priority') {
      const priorityOrder = { High: 1, Medium: 2, Low: 3 };
      tasks = tasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    }

    return tasks;
  }


  private saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks()));
  }

  openAddDialog() {
    const dialogRef = this.dialog.open(AddTaskDialog, { width: '500px', data: { mode: 'add' } });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.tasks.update(current => {
          const updated = [...current, result];
          localStorage.setItem('tasks', JSON.stringify(updated));
          return updated;
        });
      }
    });
  }

  editTask(index: number) {
    const dialogRef = this.dialog.open(AddTaskDialog, {
      width: '500px',
      data: { mode: 'edit', task: { ...this.tasks()[index] } }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.tasks.update(current => {
          const copy = [...current];
          copy[index] = result;
          localStorage.setItem('tasks', JSON.stringify(copy));
          return copy;
        });
      }
    });
  }

  deleteTask(index: number) {
    if (confirm('Are you sure you want to delete this task?')) {
      this.tasks.update(current => {
        const updated = current.filter((_, i) => i !== index);
        localStorage.setItem('tasks', JSON.stringify(updated));
        return updated;
      });
    }
  }

  logout() {
    if (confirm('Are you sure you want to logout?')) {
      localStorage.clear();
      this.router.navigate(['/login']);
    }
  }
}
