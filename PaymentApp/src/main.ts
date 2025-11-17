import { platformBrowser } from '@angular/platform-browser';
import { AppModule } from './app/app-module';

// Pornirea aplicației Angular prin încărcarea modulului principal
platformBrowser().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true,
})
  .catch(err => console.error(err));
