// app.component.ts
import { Component } from '@angular/core';
import { TodoListComponent } from './todo-list/todo-list.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [TodoListComponent],
    template: `
        <h1>Mi Lista de Tareas</h1>
        <app-todo-list></app-todo-list>
    `
})
export class AppComponent {}