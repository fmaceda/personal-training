// todo-list.component.ts
import { Component } from '@angular/core';
import { TodoItemComponent } from '../todo-item/todo-item.component';

@Component({
    selector: 'app-todo-list',
    standalone: true,
    imports: [
        TodoItemComponent
    ],
    template: `
        <div class="list-container">
            <!-- Placeholder -->
        </div>
    `
})
export class TodoListComponent {}