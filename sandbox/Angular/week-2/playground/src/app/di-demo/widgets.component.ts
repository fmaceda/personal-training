import { Component } from '@angular/core';
import { CounterService } from './counter.service';

// PREDICTION (fill in BEFORE running):
//   "created" logs total: 3
//   Which widgets show linked counts: the shared ones
//   When is the root instance created (startup vs. first injection): first injection

// Uses the ROOT instance
@Component({
  selector: 'app-shared-widget',
  standalone: true,
  template: `
    <!-- TODO 4: show instance id + count, and a button calling increment() -->
    <p> Id: {{counterService.id}} </p>
    <p> Count: {{counterService.count}} </p>
    <button (click)="counterService.increment()"> Increment </button>
  `,
})
export class SharedWidgetComponent {
  // TODO 5: inject CounterService (constructor injection)
  constructor(public counterService: CounterService) {}
}

// Second consumer of the ROOT instance
@Component({
  selector: 'app-shared-widget-2',
  standalone: true,
  template: `
    <!-- TODO 6: same as above -->
    <p> Id: {{counterService.id}} </p>
    <p> Count: {{counterService.count}} </p>
    <button (click)="counterService.increment()"> Increment </button>
  `,
})
export class SharedWidget2Component {
  // TODO 7: inject CounterService
  constructor(public counterService: CounterService) {}
}

// Overrides the service at component level -> its own instance per component instance
@Component({
  selector: 'app-scoped-widget',
  standalone: true,
  // TODO 8: add the component-level provider
  providers: [CounterService],
  template: `
    <!-- TODO 9: same as above -->
    <p> Id: {{counterService.id}} </p>
    <p> Count: {{counterService.count}} </p>
    <button (click)="counterService.increment()"> Increment </button>
  `,
})
export class ScopedWidgetComponent {
  // TODO 10: inject CounterService
  constructor(public counterService: CounterService) {}
}
