import { Component } from '@angular/core';
import {
  SharedWidgetComponent,
  SharedWidget2Component,
  ScopedWidgetComponent,
} from './widgets.component';

@Component({
  selector: 'app-root',
  standalone: true,
  // TODO 11: which components does this template use? (remember: imports are per-template)
  imports: [SharedWidgetComponent, SharedWidget2Component, ScopedWidgetComponent],
  template: `
    <h2>Root-provided</h2>
    <!-- TODO 12: render both shared widgets -->
    <app-shared-widget></app-shared-widget>
    <app-shared-widget-2></app-shared-widget-2>

    <h2>Component-provided</h2>
    <!-- TODO 13: render ScopedWidgetComponent TWICE -->
    <app-scoped-widget></app-scoped-widget>
    <app-scoped-widget></app-scoped-widget>
  `,
})
export class AppComponent {}
