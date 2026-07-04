import { Injectable } from '@angular/core';
import { CLIENT_CONFIG } from '../interfaces/client.config';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  initialise(): void {
    const colors = CLIENT_CONFIG.branding.colors;

    Object.entries(colors).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--${key}`, value);
    });
  }
}
