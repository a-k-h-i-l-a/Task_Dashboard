import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Task } from './components/task/task';

export const routes: Routes = [
    {
        path: 'login', component: Login
    },
    {
        path: 'tasks', component: Task
    },
    { path: '**', redirectTo: 'login' },
    { path: '', redirectTo: '/login', pathMatch: 'full' }
]
