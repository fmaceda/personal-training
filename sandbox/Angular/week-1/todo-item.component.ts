/**
 * Exercise: TodoItemComponent
 * Build a component that:
 * - Takes an @Input() todo: { id: number; text: string; done: boolean }
 * - Displays the todo text via interpolation
 * - Uses property binding to set a CSS class (or [class.done]) based on todo.done
 * - Uses two-way binding ([(ngModel)] or a manual @Input/@Output pair) on an editable text field for todo.text
 * - Uses event binding on a "Toggle Done" button that flips todo.done and emits an @Output() toggled
 * - Logs from at least 4 lifecycle hooks: ngOnChanges, ngOnInit, ngAfterViewInit, ngOnDestroy
 */
@Component({
    selector: 'app-todo-item',
    template: `
    <input [(ngModel)]='text'></input>
    <p [class.done]="done"> {{text}} </p>
    <button (click)="handleClick()">Toggle</button>
    <div #myElement>Native element...</div>
    `
})
export class TodoItemComponent implements OnInit, OnChanges, AfterViewInit, OnDestroy {
    @Input() todo: { id: number; text: string; done: boolean };
    @Output() toggled = new EventEmitter();

    @ViewChild('myElement') elementRef!: ElementRef;
  
    private subscription!: Subscription;

    id: number;
    text: string;
    done: boolean 

    ngOnInit() {
        console.log("After the component is initialized")
        this.id = this.todo.id;
        this.text = this.todo.text;
        this.done = this.todo.done;
    }

    ngOnChanges(changes: SimpleChanges) {
        console.log("Before ngOnInit and after every time any Input changes")
        const currTodo = changes['todo'].currentValue;
        this.id = currTodo.id;
        this.text = currTodo.text;
        this.done = currTodo.done;
    }

    ngAfterViewInit(): void {
        console.log('The DOM is ready:', this.elementRef.nativeElement);
    }

    ngOnDestroy(): void {
        console.log('The component is going to be destroyed. Cleaning...');
        
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }

    handleClick() {
        this.done = !this.done;
        this.toggled.emit(this.done);
    }
}