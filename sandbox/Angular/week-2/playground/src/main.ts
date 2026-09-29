import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/di-demo/app.component';
import { LeakDrillHostComponent } from './app/leak-drill/leak-drill-host.component';

// Week 2 DI demo lives in ./app/di-demo. Swap the root component here for later exercises.
bootstrapApplication(LeakDrillHostComponent, appConfig)
  .catch((err) => console.error(err));
