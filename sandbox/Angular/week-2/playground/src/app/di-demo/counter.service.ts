import { Injectable } from '@angular/core';

// TODO 1: make this a root-provided service (decorator + option)
@Injectable({ providedIn: 'root' })
export class CounterService {
  readonly id = Math.random().toString(36).slice(2, 7);
  count = 0;

  constructor() {
    // TODO 2: log a "created" message including this.id
    console.log('CounterService created', this.id);
  }

  increment(): void {
    // TODO 3: increase count
    this.count++;
  }
}
