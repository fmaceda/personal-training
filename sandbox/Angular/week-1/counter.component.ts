@Component({
    selector: 'app-counter',
    template: `<p> {{counter}} </p> <button (click)="handleClick($event)"> Increment </button>`
})
export class CounterComponent implements OnInit, OnChanges {
    @Input() startValue: number;
    @Output() valueChanged = new EventEmitter();
    counter: number;

    ngOnInit() {
        console.log("After the component is initialized")
        this.counter = this.startValue;
    }

    ngOnChanges(changes: SimpleChanges) {
        console.log("Before ngOnInit and after every time any Input changes")
        this.counter = changes['startValue'].currentValue
        this.valueChanged.emit(this.counter);
    }

    handleClick(event) {
        this.counter++;
        this.valueChanged.emit(this.counter);
    }
}