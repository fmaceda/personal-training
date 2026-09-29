import { Component, signal } from '@angular/core';
import { TickerService } from './ticker.service';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

// PREDICTION (fill in BEFORE running), for each variant below:
//   After I click "Hide" (component destroyed), does "[ticker] emitted" keep logging? Do the
//   component's own logs keep printing? Why?
//   V1 leaky: yes, because it's not unsubscribing from the observable
//   V2 async pipe: no, because the pipe subscribes for you and unsubscribes on destroy
//   V3 takeUntilDestroyed: ?

// ---- V1: the deliberate leak ----
@Component({
  selector: 'app-leaky',
  template: `<p>Leaky ticks: {{ ticks() }}</p>`,
})
export class LeakyComponent {
  ticks = signal(0);

  constructor(private ticker: TickerService) {
    // TODO 1: subscribe to ticker.tick$, set this.ticks, and console.log
    //         '[leaky] got' plus the value. Do NOT unsubscribe (this is the bug).
    this.ticker.tick$.subscribe((value) => {
      this.ticks.set(value);
      console.log('[leaky] got', value);
    });
  }
}

// ---- V2: fix with the async pipe ----
@Component({
  selector: 'app-async-fix',
  // TODO 2: render the stream with the async pipe (remember: pipes are imported per-template)
  imports: [AsyncPipe],
  template: `<p>Async ticks: {{ ticks$ | async }}</p>`,
})
export class AsyncFixComponent {
  ticks$: Observable<number>;
  // TODO 3: expose the service's stream to the template, no manual subscribe
  constructor(private ticker: TickerService) {
    this.ticks$ = this.ticker.tick$;
  }
}

// ---- V3: fix with takeUntilDestroyed ----
@Component({
  selector: 'app-destroyed-fix',
  template: `<p>takeUntilDestroyed ticks: {{ ticks() }}</p>`,
})
export class DestroyedFixComponent {
  ticks = signal(0);

  constructor(private ticker: TickerService) {
    // TODO 4: same subscribe as V1 but end it on component destroy.
    //         Import takeUntilDestroyed from '@angular/core/rxjs-interop'.
    //         Why does it work inside the constructor without passing anything in?
    this.ticker.tick$.pipe(takeUntilDestroyed()).subscribe(value => {
      this.ticks.set(value);
      console.log('[destroyed-fix] got', value);
    })
  }
}
