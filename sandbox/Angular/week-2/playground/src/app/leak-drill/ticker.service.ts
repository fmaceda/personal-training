import { Injectable } from '@angular/core';
import { interval, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

// Long-lived, root-provided source: it outlives any component that subscribes to it.
@Injectable({ providedIn: 'root' })
export class TickerService {
  readonly tick$: Observable<number> = interval(1000).pipe(
    tap((n) => console.log('[ticker] emitted', n)),
  );
}
