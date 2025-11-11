import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task } from '../models/task.models';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasksSubject = new BehaviorSubject<Task[]>(this.loadTasks());
  tasks$ = this.tasksSubject.asObservable();

  private loadTasks(): Task[] {
    return JSON.parse(localStorage.getItem('tasks') || '[]');
  }

  private saveTasks(tasks: Task[]) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  addTask(task: Task) {
    const tasks = [...this.tasksSubject.value, task];
    this.tasksSubject.next(tasks);
    this.saveTasks(tasks);
  }

  updateTask(task: Task) {
    const tasks = this.tasksSubject.value.map(t => t.id === task.id ? task : t);
    this.tasksSubject.next(tasks);
    this.saveTasks(tasks);
  }

  deleteTask(id: number) {
    const tasks = this.tasksSubject.value.filter(t => t.id !== id);
    this.tasksSubject.next(tasks);
    this.saveTasks(tasks);
  }
}
