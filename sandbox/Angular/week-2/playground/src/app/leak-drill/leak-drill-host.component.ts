import { Component } from '@angular/core';
import { LeakyComponent, AsyncFixComponent, DestroyedFixComponent } from './leak-drill.component';

// Toggle to create/destroy each variant and watch the console.
@Component({
  selector: 'app-root',
  // TODO 5: imports for the three variants (per-template!)
  imports: [LeakyComponent, AsyncFixComponent, DestroyedFixComponent],
  template: `
    <button (click)="show = !show">{{ show ? 'Hide' : 'Show' }}</button>

    @if (show) {
      <!-- TODO 6: render app-leaky, app-async-fix, app-destroyed-fix.
           Test ONE variant at a time first (comment the others out) so the logs are unambiguous. -->
      <!-- <app-leaky></app-leaky> -->
      <!-- <app-async-fix></app-async-fix> -->
      <app-destroyed-fix></app-destroyed-fix>
    }
  `,
})
export class LeakDrillHostComponent {
  show = true;
}
