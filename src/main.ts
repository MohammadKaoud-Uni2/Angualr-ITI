import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';

import { FooterComponent } from './app/Components/footer/footer.component';
import { AppComponent } from './app/app.component';
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
